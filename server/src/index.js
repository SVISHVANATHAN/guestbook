require('dotenv').config();
const app = require('./app');

const port = Number(process.env.PORT || 5001);

const server = app.listen(port, () => {
  console.log(`Guestbook API listening on http://localhost:${port}`);
});

async function shutdown() {
  server.close(() => {
    process.exit(0);
  });
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
