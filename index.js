const express = require('express');
const app = express();
const cors = require('cors');

app.enable('trust proxy');
app.use(cors({ optionsSuccessStatus: 200 }));
app.use(express.static('public'));

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/views/index.html');
});

app.get('/api/whoami', (req, res) => {
  let ip = req.headers['x-forwarded-for']?.split(',')[0].trim()
    || req.socket.remoteAddress
    || req.ip;

  if (ip && ip.startsWith('::ffff:')) {
    ip = ip.substring(7);
  }

  console.log('IP:', ip);
  console.log('Language:', req.headers['accept-language']);
  console.log('Software:', req.headers['user-agent']);

  res.json({
    ipaddress: ip,
    language: req.headers['accept-language'],
    software: req.headers['user-agent']
  });
});

const listener = app.listen(process.env.PORT || 3000, () => {
  console.log('App is listening on port ' + listener.address().port);
});