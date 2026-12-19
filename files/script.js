/* ====== YAHAN APNI DETAILS BHAR DO ====== */
const CONFIG = {
  orgName: "Gopiyapar Foundation",
  tagline: "Serving Humanity With Compassion",
  qrImage: "images/qr-code.png",     // apna QR code image isi naam se images folder me daal do
  upiNumber: "XXXXXXXXXX",           // UPI mobile number
  upiId: "yourname@upi",             // UPI ID
  whatsapp: "91XXXXXXXXXX",          // owner WhatsApp (91 ke saath, bina + ke)
  signatory: "Authorized Signatory",
  regLine: "Reg. No: XXXXXXXX | Address: Your City, India"
};
/* ======================================== */

document.querySelectorAll('[data-org]').forEach(e=>e.textContent=CONFIG.orgName);

// ---- Donate page ----
const radios=document.querySelectorAll('input[name=mode]');
if(radios.length){
  document.getElementById('qrImg').src=CONFIG.qrImage;
  document.getElementById('upiNum').textContent=CONFIG.upiNumber;
  document.getElementById('upiId').textContent=CONFIG.upiId;
  const wa=`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent('Namaste, maine membership ke liye payment kar diya hai. Receipt attached hai.')}`;
  document.getElementById('waBtn').href=wa;
  const closeAll=()=>{
    document.querySelectorAll('.panel').forEach(p=>p.classList.remove('show'));
    radios.forEach(r=>r.checked=false);
  };
  radios.forEach(r=>r.addEventListener('click',()=>{
    document.querySelectorAll('.panel').forEach(p=>p.classList.remove('show'));
    document.getElementById(r.value).classList.add('show');
  }));
  document.querySelectorAll('.panel').forEach(p=>p.addEventListener('click',e=>{
    if(e.target===p||e.target.classList.contains('x'))closeAll();
  }));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeAll()});
}
function copyText(id,btn){
  navigator.clipboard.writeText(document.getElementById(id).textContent).then(()=>{
    const t=btn.textContent;btn.textContent='Copied ✓';setTimeout(()=>btn.textContent=t,1500);
  });
}

// ---- Certificate page ----
const form=document.getElementById('certForm');
if(form){
  const $=id=>document.getElementById(id);
  const iso=new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);
  $('idate').value=iso; $('org').value=CONFIG.orgName; $('tag').value=CONFIG.tagline; $('sdes').value=CONFIG.signatory;
  const readImg=(inp,img)=>inp.addEventListener('change',()=>{
    const f=inp.files[0]; if(!f)return;
    const r=new FileReader(); r.onload=()=>{img.src=r.result;img.style.display='inline-block'}; r.readAsDataURL(f);
  });
  readImg($('logoF'),$('cLogo')); readImg($('sigF'),$('cSig'));
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const v=id=>$(id).value.trim();
    const d=new Date($('idate').value||iso);
    $('cOrg').textContent=v('org')||CONFIG.orgName;
    $('cTag').textContent=v('tag');
    $('cName').textContent=v('name');
    $('cAge').textContent=v('age');
    $('cAddr').textContent=v('addr');
    $('cMob').textContent=v('mob');
    $('cType').textContent=$('mtype').value;
    $('cId').textContent=v('mid')||('GPF-'+d.getFullYear()+'-'+Math.floor(10000+Math.random()*90000));
    $('cDate').textContent=d.toLocaleDateString('en-IN',{day:'2-digit',month:'long',year:'numeric'});
    $('cSName').textContent=v('sname');
    $('cSDes').textContent=v('sdes')||'Authorized Signatory';
    $('result').style.display='block';
    $('result').scrollIntoView({behavior:'smooth'});
  });
  document.getElementById('dlBtn').addEventListener('click',async()=>{
    const el=document.getElementById('certificate');
    const canvas=await html2canvas(el,{scale:2,backgroundColor:'#fffdf5'});
    const {jsPDF}=window.jspdf;
    const pdf=new jsPDF({orientation:'landscape',unit:'mm',format:'a4'});
    pdf.addImage(canvas.toDataURL('image/png'),'PNG',0,0,297,210);
    const n=document.getElementById('cName').textContent.replace(/\s+/g,'_');
    pdf.save('Membership_Certificate_'+n+'.pdf');
  });
}
