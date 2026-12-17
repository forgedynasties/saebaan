const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const money=n=>'$'+Math.round(n).toLocaleString('en-US');
$$('.tabs button').forEach(b=>b.onclick=()=>{$$('.tabs button').forEach(x=>x.setAttribute('aria-selected',x===b));$$('.pane').forEach(p=>p.hidden=p.id!==b.dataset.p);history.replaceState(null,'','#'+b.dataset.p)});
if(location.hash){const b=$(`.tabs button[data-p="${location.hash.slice(1)}"]`);b&&b.click()}
async function copyText(t,btn){try{await navigator.clipboard.writeText(t)}catch{const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();document.execCommand('copy');a.remove()}const o=btn.textContent;btn.textContent='Copied';setTimeout(()=>btn.textContent=o,1400)}
function bubble(box,who,html){const d=document.createElement('div');d.className='msg '+who;d.innerHTML=html;box.append(d);box.scrollTop=box.scrollHeight}
