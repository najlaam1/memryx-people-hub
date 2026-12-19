const RECIPIENT = "Najlaa.alsaadan@memryx.com";
const security = {"X-Content-Type-Options":"nosniff","Referrer-Policy":"no-referrer","Permissions-Policy":"camera=(), microphone=(), geolocation=()","Content-Security-Policy":"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'none'; form-action 'self'"};
const json=(obj,status=200)=>new Response(JSON.stringify(obj),{status,headers:{...security,"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store"}});
const h=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const config=(req,env)=> {
  let id=req.headers.get("oai-authenticated-user-id");
  let allowed=String(env.MS_GRAPH_ALLOWED_USER_IDS||"").split(",").map(x=>x.trim()).filter(Boolean);
  let authorized=!!id&&allowed.includes(id);
  let ready=authorized&&env.MS_GRAPH_ENABLED==="true"&&["MS_GRAPH_TENANT_ID","MS_GRAPH_CLIENT_ID","MS_GRAPH_CLIENT_SECRET","MS_GRAPH_SENDER"].every(k=>!!env[k]);
  return {authorized,ready};
};
function bodyHtml(ref,f){return '<html><body style="font-family:Arial,sans-serif;color:#12284b"><div style="background:#0d1e3a;padding:20px"><img src="cid:memryx-logo" alt="MemryX" width="200"></div><h2>MemryX People Hub</h2><p dir="rtl">السلام عليكم، يرجى مراجعة طلب الموظف المرفق.</p><p>Hello, please review the attached employee request.</p><table cellpadding="8"><tr><td>الرقم المرجعي / Reference</td><td>'+h(ref)+'</td></tr><tr><td>نوع الخدمة / Service</td><td>'+h(f.ar+" / "+f.en)+'</td></tr><tr><td>الحالة / Status</td><td>مقدم للمراجعة / Submitted for review</td></tr></table><p>Human Resources &amp; Employee Self-Service Portal</p></body></html>';}
async function sendMail(request,env){
  const {authorized,ready}=config(request,env);
  if(!authorized)return json({accepted:false,error:"not_authorized"},403);
  if(!ready)return json({accepted:false,error:"not_configured"},503);
  if(request.headers.get("Origin")!==new URL(request.url).origin||!request.headers.get("Content-Type")?.startsWith("application/json"))return json({accepted:false,error:"invalid_origin"},403);
  const declared=Number(request.headers.get("Content-Length")||0);
  if(declared>3900000)return json({accepted:false,error:"attachment_too_large"},413);
  let data;
  try{let raw=await request.text();if(raw.length>3900000)return json({accepted:false,error:"attachment_too_large"},413);data=JSON.parse(raw);}catch{return json({accepted:false,error:"invalid_request"},400);}
  const ref=data?.ref,id=data?.formId,pdf=data?.pdf;
  let f=FORM_MAP[id];
  if(!f||typeof ref!=="string"||!/^MX-\d{8}-[A-F0-9]{8}$/.test(ref)||typeof pdf!=="string"||pdf.length>3800000||!pdf.startsWith("JVBERi0")||!/^[A-Za-z0-9+/]+={0,2}$/.test(pdf))return json({accepted:false,error:"invalid_request"},400);
  const sender=String(env.MS_GRAPH_SENDER);
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sender)||!/^[A-Za-z0-9.-]+$/.test(String(env.MS_GRAPH_TENANT_ID)))return json({accepted:false,error:"invalid_configuration"},503);
  try{
    const tokenRes=await fetch("https://login.microsoftonline.com/"+encodeURIComponent(env.MS_GRAPH_TENANT_ID)+"/oauth2/v2.0/token",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:new URLSearchParams({client_id:env.MS_GRAPH_CLIENT_ID,client_secret:env.MS_GRAPH_CLIENT_SECRET,scope:"https://graph.microsoft.com/.default",grant_type:"client_credentials"})});
    if(!tokenRes.ok)return json({accepted:false,error:"mail_auth_failed"},502);
    const token=(await tokenRes.json()).access_token;
    if(!token)return json({accepted:false,error:"mail_auth_failed"},502);
    const message={subject:"MemryX HR | "+ref+" | "+f.en,body:{contentType:"HTML",content:bodyHtml(ref,f)},toRecipients:[{emailAddress:{address:RECIPIENT}}],attachments:[{"@odata.type":"#microsoft.graph.fileAttachment",name:ref+".pdf",contentType:"application/pdf",contentBytes:pdf},{"@odata.type":"#microsoft.graph.fileAttachment",name:"memryx-logo.webp",contentType:"image/webp",contentId:"memryx-logo",isInline:true,contentBytes:ASSETS["/assets/memryx-logo.webp"].data}]};
    const graph=await fetch("https://graph.microsoft.com/v1.0/users/"+encodeURIComponent(sender)+"/sendMail",{method:"POST",headers:{Authorization:"Bearer "+token,"Content-Type":"application/json"},body:JSON.stringify({message,saveToSentItems:true})});
    // 202 means accepted for processing, not proof of delivery.
    if(graph.status===202)return json({accepted:true,state:"accepted_for_processing",reference:ref},202);
    return json({accepted:false,error:"mail_provider_rejected"},502);
  }catch{return json({accepted:false,error:"mail_provider_unavailable"},502);}
}
export default {async fetch(request,env){
  const path=new URL(request.url).pathname;
  if(path==="/api/email/status"&&request.method==="GET"){const c=config(request,env);return json({ready:c.ready,state:c.ready?"configured":"unconfigured",provider:"Microsoft 365"});}
  if(path==="/api/email/send"&&request.method==="POST")return sendMail(request,env);
  if(path.startsWith("/api/"))return json({error:"not_found"},404);
  if(!["GET","HEAD"].includes(request.method))return new Response("Method Not Allowed",{status:405,headers:security});
  let a=ASSETS[path==="/"?"/index.html":path];
  if(!a)return new Response("Not Found",{status:404,headers:security});
  let body=a.binary?Uint8Array.from(atob(a.data),c=>c.charCodeAt(0)):a.data;
  return new Response(request.method==="HEAD"?null:body,{headers:{...security,"Content-Type":a.mime,"Cache-Control":"no-cache"}});
}};
