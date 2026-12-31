const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const files = {'/':'index.html','/index.html':'index.html','/styles.css':'styles.css','/model.js':'model.js','/sections.js':'sections.js','/app.js':'app.js','/activity.js':'activity.js','/activity-ui.js':'activity-ui.js', '/assets/handshake_logo1.png':'assets/handshake_logo1.png','/assets/handshake_logo2.png':'assets/handshake_logo2.png','/assets/handshake_icon_logo1.png':'assets/handshake_icon_logo1.png','/assets/handshake_icon_logo2.png':'assets/handshake_icon_logo2.png'};
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.png':'image/png'};
http.createServer((req,res)=>{
  const name=files[new URL(req.url,'http://localhost').pathname];
  if(!name){res.writeHead(404).end('Not found');return;}
  res.setHeader('Content-Type',types[path.extname(name)]);
  fs.createReadStream(path.join(__dirname,name)).on('error',()=>res.writeHead(500).end('Unable to read file')).pipe(res);
}).listen(Number(process.env.PORT)||4187,'127.0.0.1',function(){console.log(`Preview available at http://localhost:${this.address().port}`);});
