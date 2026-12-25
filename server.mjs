import {createServer} from 'node:http';
import {trace} from './docs/core.mjs';
const token=process.env.ABYSS_API_KEY;
createServer(async(req,res)=>{
 const send=(status,data)=>{res.writeHead(status,{'Content-Type':'application/json'});res.end(JSON.stringify(data))};
 if(token&&req.headers.authorization!=='Bearer '+token)return send(401,{error:'Unauthorized'});
 if(req.method==='GET'&&req.url==='/v1/abyss')return send(200,{object:'abyss',status:'available',gazing_back:true,message:'Hello, researcher.'});
 if(req.method!=='POST'||req.url!=='/v1/traces')return send(404,{error:'Endpoint not implemented'});
 try{let body='';for await(const chunk of req){body+=chunk;if(Buffer.byteLength(body)>1000000)return send(413,{error:'Request too large'})}send(200,trace(JSON.parse(body)))}catch(e){send(400,{error:e.message})}
}).listen(Number(process.env.PORT||8080),process.env.HOST||'127.0.0.1');
