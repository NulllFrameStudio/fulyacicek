const data=[
{n:"Pembe Güller Buketi",t:"buket",e:"🌹",p:"650 ₺",c:"#fbd3de"},
{n:"Lale Buketi",t:"buket",e:"🌷",p:"480 ₺",c:"#fde2c8"},
{n:"Ayçiçeği Buketi",t:"buket",e:"🌻",p:"520 ₺",c:"#fff0b8"},
{n:"Mevsim Çiçekleri Aranjman",t:"aranjman",e:"💐",p:"850 ₺",c:"#e6d8f5"},
{n:"Orkide Aranjman",t:"aranjman",e:"🪻",p:"1.200 ₺",c:"#e9d4f0"},
{n:"Papatya Sepeti",t:"aranjman",e:"🌼",p:"560 ₺",c:"#e4f1d4"},
{n:"Barış Çiçeği Saksı",t:"saksi",e:"🪴",p:"380 ₺",c:"#d6ecd9"},
{n:"Kaktüs Seti",t:"saksi",e:"🌵",p:"290 ₺",c:"#d4ecdc"},
{n:"Çikolata",t:"cikolata",e:"🍫",p:"290 ₺",c:"#ebd3d7"},
{n:"Kalpli Çikolata",t:"cikolata",e:"💖",p:"390 ₺",c:"#ebd3d7"},
];
const box=document.getElementById('products');
function render(f){
  box.innerHTML=data.filter(d=>f==='hepsi'||d.t===f).map(d=>
   `<div class="card prod"><div class="img" style="background:${d.c}">${d.e}</div><div class="info"><h3>${d.n}</h3><b>${d.p}</b></div></div>`).join('');
}
render('hepsi');
document.getElementById('filters').addEventListener('click',e=>{
  const b=e.target.closest('.chip'); if(!b) return;
  document.querySelectorAll('.chip').forEach(c=>c.classList.remove('on'));
  b.classList.add('on'); render(b.dataset.f);
});
const menu=document.getElementById('menu');
document.getElementById('burger').onclick=()=>menu.classList.toggle('open');
menu.addEventListener('click',()=>menu.classList.remove('open'));
document.getElementById('yil').textContent=new Date().getFullYear();
// Sayaç animasyonu
const io=new IntersectionObserver(es=>es.forEach(en=>{
  if(!en.isIntersecting) return; io.unobserve(en.target);
  const el=en.target,max=+el.dataset.n;let v=0;const step=Math.max(1,Math.ceil(max/60));
  const id=setInterval(()=>{v=Math.min(max,v+step);el.textContent=v.toLocaleString('tr-TR');if(v>=max)clearInterval(id)},25);
}),{threshold:.5});
document.querySelectorAll('[data-n]').forEach(el=>io.observe(el));
// Form
document.getElementById('form').addEventListener('submit',e=>{
  e.preventDefault();
  const ok=document.getElementById('ok'),ad=document.getElementById('ad').value.trim(),m=document.getElementById('msg').value.trim();
  ok.style.display='block';
  if(!ad||!m){ok.style.color='#c2436b';ok.textContent='Lütfen adınızı ve mesajınızı yazın.';return}
  ok.style.color='';ok.textContent='Teşekkürler '+ad+'! Mesajınız alındı, en kısa sürede dönüş yapacağız.';
  e.target.reset();
});
