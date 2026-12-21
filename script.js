
// Header blur on scroll
const header=document.querySelector('header');
const onScroll=()=>header.classList.toggle('rolado',window.scrollY>30);
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
// Mobile menu
const btnMenu=document.querySelector('.btn-menu'),menu=document.querySelector('nav.menu');
if(btnMenu){btnMenu.addEventListener('click',()=>{const a=menu.classList.toggle('aberto');btnMenu.classList.toggle('aberto',a);btnMenu.setAttribute('aria-expanded',a);});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('aberto');btnMenu.classList.remove('aberto');}));}
// Reveal on scroll
const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visivel');obs.unobserve(e.target);}}),{threshold:.12});
document.querySelectorAll('.revelar').forEach(el=>obs.observe(el));
// Animated counters (en-US formatting)
const obsN=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;obsN.unobserve(e.target);
  const target=+e.target.dataset.contador,suf=e.target.dataset.sufixo||'',pre=e.target.dataset.prefixo||'';const ini=performance.now(),dur=1600;
  const step=t=>{const p=Math.min((t-ini)/dur,1),v=Math.round(target*(1-Math.pow(1-p,3)));e.target.textContent=pre+v.toLocaleString('en-US')+suf;if(p<1)requestAnimationFrame(step);};requestAnimationFrame(step);}),{threshold:.4});
document.querySelectorAll('[data-contador]').forEach(el=>obsN.observe(el));
// Testimonial carousel
const trilha=document.querySelector('.trilha');
if(trilha){const total=trilha.children.length;const pontos=document.querySelector('.pontos');let i=0,timer;
  for(let k=0;k<total;k++){const b=document.createElement('button');b.setAttribute('aria-label','Testimonial '+(k+1));b.addEventListener('click',()=>{go(k);restart();});pontos.appendChild(b);}
  const go=n=>{i=(n+total)%total;trilha.style.transform='translateX(-'+i*100+'%)';[...pontos.children].forEach((b,k)=>b.classList.toggle('ativo',k===i));};
  const restart=()=>{clearInterval(timer);timer=setInterval(()=>go(i+1),5500);};
  go(0);restart();}
// FAQ accordion
document.querySelectorAll('.faq-item').forEach(item=>{const p=item.querySelector('.faq-pergunta'),r=item.querySelector('.faq-resposta');
  p.addEventListener('click',()=>{const open=item.classList.contains('aberto');
    document.querySelectorAll('.faq-item.aberto').forEach(o=>{o.classList.remove('aberto');o.querySelector('.faq-resposta').style.maxHeight=0;o.querySelector('.faq-pergunta').setAttribute('aria-expanded','false');});
    if(!open){item.classList.add('aberto');r.style.maxHeight=r.scrollHeight+'px';p.setAttribute('aria-expanded','true');}});});
// Portfolio filter
document.querySelectorAll('[data-filtro-grupo]').forEach(grupo=>{const botoes=grupo.querySelectorAll('[data-filtro]'),itens=grupo.querySelectorAll('[data-categoria]');
  botoes.forEach(b=>b.addEventListener('click',()=>{botoes.forEach(x=>x.classList.remove('ativa'));b.classList.add('ativa');
    const f=b.dataset.filtro;itens.forEach(it=>{const cats=it.dataset.categoria.split(' ');it.style.display=(f==='all'||cats.includes(f))?'':'none';});}));});
// Project Budget Estimator
const EST_BASE={custom:18,renovation:14,addition:15,adu:12,commercial:11,interiors:8};
const EST_MULT={standard:1,premium:1.25,luxury:1.55};
const EST_LABELS={custom:'Custom Home',renovation:'Renovation',addition:'Addition',adu:'ADU / Guest House',commercial:'Commercial Space',interiors:'Interior Design'};
const EST_FINISH={standard:'Standard',premium:'Premium',luxury:'Luxury'};
const estTipo=document.getElementById('est-tipo'),estTam=document.getElementById('est-tamanho'),estTamValor=document.getElementById('est-tamanho-valor'),estRes=document.getElementById('est-resultado'),estDet=document.getElementById('est-detalhe');
let estFinish='premium',estAtual=null;
const fmtUSD=v=>'$'+v.toLocaleString('en-US');
const round100=v=>Math.round(v/100)*100;
function calcEstimativa(){
  const tipo=estTipo.value,sqft=+estTam.value;
  let fee=sqft*EST_BASE[tipo]*EST_MULT[estFinish];
  fee=Math.max(fee,1900);
  const low=round100(fee*.85),high=round100(fee*1.15);
  estTamValor.textContent=sqft.toLocaleString('en-US')+' sq ft';
  estRes.textContent=fmtUSD(low)+' – '+fmtUSD(high);
  estDet.textContent=EST_LABELS[tipo]+' · '+sqft.toLocaleString('en-US')+' sq ft · '+EST_FINISH[estFinish]+' finishes';
  estAtual={tipo,sqft,finish:estFinish,low,high};
}
if(estTipo&&estTam){
  estTipo.addEventListener('change',calcEstimativa);
  estTam.addEventListener('input',calcEstimativa);
  document.querySelectorAll('[data-acabamento]').forEach(b=>b.addEventListener('click',()=>{
    document.querySelectorAll('[data-acabamento]').forEach(x=>x.classList.remove('ativo'));
    b.classList.add('ativo');estFinish=b.dataset.acabamento;calcEstimativa();}));
  calcEstimativa();
  document.getElementById('est-cta').addEventListener('click',()=>{
    if(!estAtual)return;
    const msg="Hi Prisma Studio! I used your estimator: "+EST_LABELS[estAtual.tipo]+", "+estAtual.sqft.toLocaleString('en-US')+" sq ft, "+EST_FINISH[estAtual.finish]+" finishes → estimated design fee "+fmtUSD(estAtual.low)+"–"+fmtUSD(estAtual.high)+". I'd like an exact quote.";
    const det=document.getElementById('details');if(det)det.value=msg;
    const pt=document.getElementById('ptype');if(pt)pt.value=EST_LABELS[estAtual.tipo];
    document.getElementById('contact').scrollIntoView({behavior:'smooth'});
    const nm=document.getElementById('name');if(nm)setTimeout(()=>nm.focus({preventScroll:true}),700);
  });
}
// Contact form -> visitor's email app (mailto with prefilled subject/body)
const CONTACT_EMAIL='hello@prismastudio.com';
const form=document.getElementById('form-contato');
if(form){form.addEventListener('submit',e=>{e.preventDefault();
  const d=new FormData(form);
  const name=(d.get('Name')||'').toString().trim();
  const subject='New project inquiry'+(name?' — '+name:'')+' (Prisma Studio website)';
  let body='Hi Prisma Studio,\n\nI found you online and would like to talk about a project.\n';
  d.forEach((v,k)=>{if(v)body+='\n'+k+': '+v;});
  body+='\n\nThanks!';
  const url='mailto:'+CONTACT_EMAIL+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
  form.dataset.mailto=url;
  window.location.href=url;});}

document.getElementById('ano').textContent=new Date().getFullYear();
