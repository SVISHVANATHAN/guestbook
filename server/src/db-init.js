const fs = require('node:fs');
const path = require('node:path');
const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
const mysqlSslOptions = require('./mysql-ssl-options');

const serverDirectory = path.resolve(__dirname, '..');
const envPath = path.join(serverDirectory, '.env');
const schemaPath = path.join(serverDirectory, 'schema.sql');

async function initializeDatabase() {
  if (!fs.existsSync(envPath)) {
    throw new Error('server/.env is missing. Copy .env.example to .env and configure the database connection.');
  }

  const settings = dotenv.parse(fs.readFileSync(envPath));

  const missingSettings = ['DB_HOST', 'DB_USER', 'DB_NAME']
    .filter((name) => !settings[name]);
  if (missingSettings.length > 0) {
    throw new Error(`Missing required database settings: ${missingSettings.join(', ')}.`);
  }

  const port = Number(settings.DB_PORT || 3306);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('DB_PORT must be a valid TCP port.');
  }

  const database = settings.DB_NAME;
  const connection = await mysql.createConnection({
    host: settings.DB_HOST,
    port,
    user: settings.DB_USER,
    password: settings.DB_PASSWORD || '',
    ...mysqlSslOptions(settings.DB_SSL)
  });

  try {
    await connection.query(
      'CREATE DATABASE IF NOT EXISTS ?? CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci',
      [database]
    );
    await connection.query('USE ??', [database]);

    const schema = fs.readFileSync(schemaPath, 'utf8');
    const statements = schema
      .split(';')
      .map((statement) => statement.trim())
      .filter(Boolean);

    for (const statement of statements) {
      await connection.query(statement);
    }

    const [tables] = await connection.execute(
      'SELECT TABLE_NAME FROM information_schema.tables WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ?',
      [database, 'messages']
    );
    if (tables.length !== 1) {
      throw new Error('Initialization completed but the messages table could not be verified.');
    }

    const [columns] = await connection.execute(
      `SELECT COLUMN_NAME, DATA_TYPE, IS_NULLABLE, COLUMN_DEFAULT, EXTRA, CHARACTER_MAXIMUM_LENGTH
       FROM information_schema.columns
       WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ?`,
      [database, 'messages']
    );
    const columnByName = new Map(columns.map((column) => [column.COLUMN_NAME, column]));
    const expectedColumns = [
      ['id', (column) => column.DATA_TYPE === 'int' && column.IS_NULLABLE === 'NO' && column.EXTRA.includes('auto_increment')],
      ['name', (column) => column.DATA_TYPE === 'varchar' && column.CHARACTER_MAXIMUM_LENGTH === 80 && column.IS_NULLABLE === 'NO'],
      ['message', (column) => column.DATA_TYPE === 'varchar' && column.CHARACTER_MAXIMUM_LENGTH === 1000 && column.IS_NULLABLE === 'NO'],
      ['created_at', (column) => column.DATA_TYPE === 'timestamp' && column.IS_NULLABLE === 'NO' && /^current_timestamp/i.test(String(column.COLUMN_DEFAULT))]
    ];

    for (const [name, isValid] of expectedColumns) {
      if (!columnByName.has(name) || !isValid(columnByName.get(name))) {
        throw new Error(`The messages table has a missing or incompatible "${name}" column.`);
      }
    }

    const [primaryKey] = await connection.execute(
      `SELECT COLUMN_NAME FROM information_schema.statistics
       WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ? AND INDEX_NAME = 'PRIMARY' AND SEQ_IN_INDEX = 1`,
      [database, 'messages']
    );
    if (primaryKey.length !== 1 || primaryKey[0].COLUMN_NAME !== 'id') {
      throw new Error('The messages table does not have id as its primary key.');
    }

    const [createdAtIndexes] = await connection.execute(
      `SELECT INDEX_NAME FROM information_schema.statistics
       WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ? AND COLUMN_NAME = ? AND INDEX_NAME <> 'PRIMARY' AND SEQ_IN_INDEX = 1`,
      [database, 'messages', 'created_at']
    );

    if (createdAtIndexes.length === 0) {
      const [namedIndexes] = await connection.execute(
        'SELECT INDEX_NAME FROM information_schema.statistics WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ? AND INDEX_NAME = ?',
        [database, 'messages', 'idx_messages_created_at']
      );
      if (namedIndexes.length > 0) {
        throw new Error('The idx_messages_created_at index already exists but does not index created_at.');
      }

      const qualifiedTable = `${mysql.escapeId(database)}.${mysql.escapeId('messages')}`;
      await connection.query(
        `CREATE INDEX ${mysql.escapeId('idx_messages_created_at')} ON ${qualifiedTable} (${mysql.escapeId('created_at')})`
      );
    }

    const [verifiedIndexes] = await connection.execute(
      `SELECT INDEX_NAME FROM information_schema.statistics
       WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ? AND COLUMN_NAME = ? AND INDEX_NAME <> 'PRIMARY' AND SEQ_IN_INDEX = 1`,
      [database, 'messages', 'created_at']
    );
    if (verifiedIndexes.length === 0) {
      throw new Error('Initialization completed but the created_at index could not be verified.');
    }

    console.log(`Database "${database}" and its messages table are ready.`);
  } finally {
    await connection.end();
  }
}

initializeDatabase().catch((error) => {
  console.error(`Database initialization failed: ${error.message}`);
  process.exitCode = 1;
});
