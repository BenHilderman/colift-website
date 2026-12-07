// Public API URL only. No service-role, admin, worker or account tokens in the browser.
const API='https://kcfceolxwmacgmmrjsva.supabase.co/functions/v1/social-api';
const $=id=>document.getElementById(id);
const route=location.pathname.replace(/^\/resources\/?/,'').replace(/\/$/,'');
const token=new URLSearchParams(location.search).get('token')||'';
let signupToken='',widget=null;
function status(text,error=false){$('status').textContent=text;$('status').classList.toggle('error',error);}
function resourceTitle(text){const words=String(text).trim().split(/\s+/),last=words.pop(),accent=document.createElement('span');accent.className='gradient';accent.textContent=last;$('title').replaceChildren(document.createTextNode(words.length?words.join(' ')+' ':''),accent);}
async function call(path,body){
  const response=await fetch(API+path,{method:body===undefined?'GET':'POST',headers:{Accept:'application/json',...(body===undefined?{}:{'Content-Type':'application/json'})},body:body===undefined?undefined:JSON.stringify(body)});
  const data=await response.json();if(!response.ok)throw new Error(data.error||'request_failed');return data;
}
function fail(error){
  const messages={resource_unavailable:'This resource isn’t available yet.',verified_direct_resource_required:'This resource isn’t available here yet. Please use the original link in Ben’s post.',signup_limit:'You’ve already requested this recently. Please check your email.',expired_or_invalid_link:'This link has expired. Please request a fresh one.',invalid_link:'This link isn’t valid.',signup_verification_failed:'Please complete the verification and try again.'};
  status(messages[error.message]||'We couldn’t complete that request. Please try again shortly.',true);
}
async function start(){
  if(location.protocol==='file:'||route===''||route==='index.html')return;
  if(route==='go') {if(!token)throw new Error('invalid_link');location.replace(API+'/go?token='+encodeURIComponent(token));return;}
  if(route==='confirm'||route==='unsubscribe') {
    $('main').classList.add('preference-flow');
    $('signup').hidden=true;$('app-description').hidden=true;$('resource-email').hidden=true;$('app-section').hidden=true;$('app-preview').hidden=true;status('');
    await call('/'+route+'?token='+encodeURIComponent(token));
    $('title').textContent=route==='confirm'?'One quick confirmation.':'Unsubscribe.';
    $('intro').textContent=route==='confirm'?'Confirm to receive the training ideas and colift updates you requested.':'Stop future newsletter and promotional emails.';
    $('preference-button').textContent=route==='confirm'?'Confirm subscription':'Unsubscribe';$('preference').hidden=false;
    $('preference').addEventListener('submit',async event=>{event.preventDefault();$('preference-button').disabled=true;try{const result=await call('/'+route+'?token='+encodeURIComponent(token),{});$('preference').hidden=true;$('title').textContent=result.ok?(route==='confirm'?'You’re subscribed.':'You’re unsubscribed.'):'Link no longer active.';$('intro').textContent=result.ok?'Your preference has been saved.':'This request is already handled or no longer valid.';}catch(error){fail(error);$('preference-button').disabled=false;}});
    return;
  }
  const match=route.match(/^r\/([0-9a-f-]{36})$/i);if(!match)throw new Error('invalid_link');
  const info=await call('/r/'+match[1]);signupToken=info.token;
  $('resource-name').textContent=info.title;document.title='Get colift · Betterfitben';$('intro').textContent='Discover workouts from the community, train at your pace, and share your version.';$('disclosure').textContent=info.newsletter_disclosure;$('sender').textContent=info.sender;$('postal').textContent=info.postal_address;$('postal').hidden=!info.postal_address;$('signup').hidden=false;$('send').disabled=false;status('');
  if(info.app_resource_url){const appURL=new URL(info.app_resource_url);if(appURL.protocol==='https:'&&appURL.hostname==='colift.fit'){$('app-resource').href=appURL.href;$('app-resource').hidden=false;$('intro').textContent='Open this resource in colift, or email yourself a copy.';}}
  if(info.creator_photo_url){const photo=$('creator-photo');photo.addEventListener('load',()=>{photo.hidden=false;$('avatar-fallback').hidden=true;});photo.addEventListener('error',()=>{photo.hidden=true;$('avatar-fallback').hidden=false;});photo.src=info.creator_photo_url;}
  if(info.turnstile_site_key){
    $('send').disabled=true;const script=document.createElement('script');script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';script.async=true;
    script.onload=()=>{widget=window.turnstile.render('#turnstile',{sitekey:info.turnstile_site_key,callback:()=>{$('send').disabled=false;},'expired-callback':()=>{$('send').disabled=true;},'error-callback':()=>{$('send').disabled=true;status('Verification couldn’t load. Please try again.',true);}});};
    script.onerror=()=>status('Verification couldn’t load. Please reload this page.',true);document.head.append(script);
  }
  $('signup').addEventListener('submit',async event=>{event.preventDefault();$('send').disabled=true;status('Saving your request…');try{const result=await call('/signup',{token:signupToken,email:$('email').value,marketing:$('marketing').checked,'cf-turnstile-response':widget!==null?window.turnstile.getResponse(widget):''});$('signup').hidden=true;$('app-description').hidden=true;$('form-panel').hidden=true;$('main').classList.add('request-complete');resourceTitle(result.preview?'Request saved.':'Check your email.');$('intro').textContent=result.preview?'Preview request saved. No email was sent.':'Your resource will arrive shortly.';if(result.marketing_confirmation_requested&&!result.preview)$('intro').textContent+=' Confirm your subscription using the link in your email.';}catch(error){fail(error);$('send').disabled=widget!==null;if(widget!==null)window.turnstile.reset(widget);}});
}
start().catch(error=>{fail(error);});
