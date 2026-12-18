(() => {
 const menu=document.querySelector('.toggle'),nav=document.querySelector('.navigation'),drop=document.querySelector('.drop'),db=drop?.querySelector('button');
 menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'Close ×':'Menu ☰';});
 db?.addEventListener('click',()=>{const open=drop.classList.toggle('open');db.setAttribute('aria-expanded',String(open));});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){drop?.classList.remove('open');db?.setAttribute('aria-expanded','false');nav?.classList.remove('open');menu?.setAttribute('aria-expanded','false');if(menu)menu.textContent='Menu ☰';}});
 document.addEventListener('click',e=>{if(drop&&!drop.contains(e.target)){drop.classList.remove('open');db?.setAttribute('aria-expanded','false');}});
 const form=document.querySelector('#enquiry');
 if(form){const type=new URLSearchParams(location.search).get('interest');if(type){const option=[...form.elements.interest.options].find(o=>o.value===type);if(option)form.elements.interest.value=type;}
 form.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(form);const message=['Name: '+f.get('name'),'Company: '+(f.get('company')||'Not provided'),'Country / location: '+(f.get('location')||'Not provided'),'Email: '+f.get('email'),'Telephone: '+(f.get('phone')||'Not provided'),'Nature of enquiry: '+f.get('interest'),'','Message:',f.get('message')].join('\n');const subject='ACT website enquiry – '+f.get('interest');document.getElementById('status').textContent='Your email app should open with the enquiry. Review it and send when ready.';location.href='mailto:contact@actpvt.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(message);});
 }
})();

