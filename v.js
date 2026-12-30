// زمان: لە تورکیا و سوریا ڕاستەوخۆ کرمانجی؛ هەڵبژاردنی خوێنەر هەمیشە لە پێشترە
(function(){
  var L='lang',here=document.documentElement.lang==='ku'?'ku':'ckb',want=null;
  try{want=localStorage.getItem(L)}catch(e){}
  if(!want&&here==='ckb'){
    var z='';try{z=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}
    if(/^(Europe\/Istanbul|Asia\/Istanbul|Turkey|Asia\/Damascus)$/.test(z))want='ku';
  }
  if(want==='ku'&&here==='ckb'){
    var a=document.querySelector('link[rel=alternate][hreflang=ku]');
    if(a){var p=new URL(a.href).pathname;location.replace(p+location.search+location.hash);return}
  }
  document.addEventListener('click',function(e){
    var t=e.target.closest&&e.target.closest('[data-lang]');
    if(t){try{localStorage.setItem(L,t.dataset.lang)}catch(x){}return}
    var v=e.target.closest&&e.target.closest('.vid a');
    if(!v)return;
    e.preventDefault();
    var b=v.parentNode,f=document.createElement('iframe');
    f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.v+'?autoplay=1&rel=0'+(here==='ku'?'&hl=ku':'');
    f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';
    f.title=document.title;b.replaceChildren(f);
  });
})();
