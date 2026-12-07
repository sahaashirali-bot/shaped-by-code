/* Shaped by Code: shared behaviour (language, menu, example ads, example leads) */
(function(){
  var doc=document.documentElement;
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();

  // English / Spanish: every element with data-es swaps its text
  var els=[].slice.call(document.querySelectorAll('[data-es]'));
  els.forEach(function(el){el.dataset.en=el.innerHTML});
  var langBtn=document.getElementById('lang'),langLabel=document.getElementById('lang-label');
  function setLang(l,keep){
    doc.lang=l;
    els.forEach(function(el){el.innerHTML=el.dataset[l]});
    if(langLabel)langLabel.textContent=l==='es'?'English':'Español';
    if(langBtn){langBtn.lang=l==='es'?'en':'es';langBtn.setAttribute('aria-label',l==='es'?'View this page in English':'Ver esta página en español')}
    if(keep)try{localStorage.setItem('sbc-lang',l)}catch(e){}
    document.dispatchEvent(new CustomEvent('sbc:lang',{detail:l}));
  }
  var saved=null;try{saved=localStorage.getItem('sbc-lang')}catch(e){}
  if(saved==='es')setLang('es');
  if(langBtn)langBtn.addEventListener('click',function(){setLang(doc.lang==='es'?'en':'es',true)});
  window.sbcT=function(en,es){return doc.lang==='es'?es:en};

  // mobile menu
  var burger=document.getElementById('burger'),menu=document.getElementById('menu');
  if(burger&&menu){
    burger.addEventListener('click',function(){var open=menu.classList.toggle('open');burger.setAttribute('aria-expanded',open)});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&menu.classList.contains('open')){menu.classList.remove('open');burger.setAttribute('aria-expanded','false');burger.focus()}});
  }

  // example ads cross-fade inside the phone
  var ads=document.querySelectorAll('.phone .ad');
  if(ads.length>1&&!reduce){
    var i=0;setInterval(function(){if(document.hidden)return;ads[i].classList.remove('on');i=(i+1)%ads.length;ads[i].classList.add('on')},3400);
  }

  // example leads slide into the inbox
  var list=document.getElementById('leads');
  if(list&&!reduce){
    var pool=[
      ['MG','Driveway replacement','Cambio de entrada','Katy · Facebook ad','Katy · anuncio de Facebook'],
      ['JT','Roof repair, storm damage','Reparación de techo por tormenta','Pearland · Instagram','Pearland · Instagram'],
      ['AR','Stamped patio','Patio estampado','Cypress · Facebook form','Cypress · formulario'],
      ['KL','Water heater install','Instalación de calentador','Sugar Land · Messenger','Sugar Land · Messenger'],
      ['DP','Fence replacement','Cambio de cerca','Spring · Facebook ad','Spring · anuncio de Facebook'],
      ['RS','AC not cooling','El aire no enfría','Missouri City · call','Missouri City · llamada']
    ],n=0;
    setInterval(function(){
      if(document.hidden)return;
      var l=pool[n%pool.length];n++;
      var li=document.createElement('li');li.className='lead new';
      li.innerHTML='<span class="av">'+l[0]+'</span><div><b>'+sbcT(l[1],l[2])+'</b><small>'+sbcT(l[3],l[4])+'</small></div><time>'+sbcT('now','ahora')+'</time>';
      list.insertBefore(li,list.firstChild);
      var times=list.querySelectorAll('time');
      for(var k=1;k<times.length;k++){var m=k*4;times[k].textContent=sbcT(m+' min',m+' min')}
      while(list.children.length>6)list.removeChild(list.lastChild);
    },3800);
  }
})();
