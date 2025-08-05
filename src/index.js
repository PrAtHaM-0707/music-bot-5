const MusicBot = require("./structures/MusicClient");
const client = new MusicBot();
module.exports = client;
client._loadPlayer()
client._loadClientEvents()
client._loadNodeEvents()
client._loadPlayerEvents()
client._loadCommands()
client.connect()

process.on('unhandledRejection', (reason, p) => {
  console.log(reason, p);
});

process.on('uncaughtException', (err, origin) => {
  console.log(err, origin);
});

process.on('uncaughtExceptionMonitor', (err, origin) => {
  console.log(err, origin);
});

process.on('multipleResolves', (type, promise, reason) => {
  console.log(type, promise, reason);
});
const http = require('http');
const server = http.createServer((req, res) => {
  res.writeHead(200);
  res.end('Alive')
});
server.listen(8080);