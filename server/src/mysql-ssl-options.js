function mysqlSslOptions(value) {
  if (typeof value !== 'string' || value.trim().toLowerCase() !== 'true') {
    return {};
  }

  return {
    ssl: {
      minVersion: 'TLSv1.2'
    }
  };
}

module.exports = mysqlSslOptions;
