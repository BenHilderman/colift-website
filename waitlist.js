(()=>{const f=document.getElementById('launch-waitlist');if(!f)return;f.addEventListener('submit',async e=>{e.preventDefault();if(!f.reportValidity())return;const b=f.querySelector('button'),status=document.getElementById('launch-status');b.disabled=true;status.textContent='Joining…';try{const r=await fetch('https://kcfceolxwmacgmmrjsva.supabase.co/functions/v1/waitlist-signup',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:f.email.value.trim(),ref:(new URLSearchParams(location.search).get('ref')||'website-jan2027').slice(0,120)})});const d=await r.json();if(!r.ok||d.ok!==true)throw Error();status.textContent='You’re on the list. We’ll email you our January movement updates.';f.reset();}catch{status.textContent='We couldn’t save that. Please try again, or contact colift.app.official@gmail.com.'}finally{b.disabled=false}})})();
(() => {
 const preview = document.getElementById('screen-preview');
 if (!preview || typeof preview.showModal !== 'function') return;
 let opener;
 document.querySelectorAll('.screen-link, .view-screen').forEach(control => control.addEventListener('click', event => {
  const link = control.matches('.screen-link') ? control : control.closest('.feature').querySelector('.screen-link');
  event.preventDefault(); opener = control;
  const img = preview.querySelector('img');
  img.src = link.href; img.alt = link.querySelector('img').alt;
  preview.showModal(); document.body.classList.add('preview-open');
 }));
 const close = () => preview.close();
 preview.querySelector('button').addEventListener('click', close);
 preview.addEventListener('click', event => { if (event.target === preview) {const r=preview.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)close();} });
 preview.addEventListener('close', () => {document.body.classList.remove('preview-open');opener?.focus();});
})();
