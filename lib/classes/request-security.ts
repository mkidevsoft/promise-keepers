export const MAX_JSON_BYTES=16384;
export function trustedMutation(req:Request):boolean {
 const origin=req.headers.get('origin');
 return req.headers.get('sec-fetch-site')!=='cross-site' && origin===new URL(req.url).origin;
}
export function jsonMediaType(req:Request):boolean {
 return req.headers.get('content-type')?.split(';')[0].trim().toLowerCase()==='application/json';
}
export async function boundedJson(req:Request):Promise<unknown>{
 const reader=req.body?.getReader(); if(!reader)throw new Error('Invalid JSON');
 const decoder=new TextDecoder('utf-8',{fatal:true}); let size=0, text='';
 try {while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>MAX_JSON_BYTES){await reader.cancel();throw new RangeError('Request too large');}text+=decoder.decode(value,{stream:true});}return JSON.parse(text+decoder.decode());}finally{reader.releaseLock();}
}
