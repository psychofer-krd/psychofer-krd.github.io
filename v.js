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
    if(t)try{localStorage.setItem(L,t.dataset.lang)}catch(x){}
  });
})();
// ڤیدیۆ: لە سەرەوەی شاشەکە لێ دەدرێت و پەڕەگرافی هەمان سات دیاری دەکات
document.addEventListener('DOMContentLoaded',function(){
  var ku=document.documentElement.lang==='ku',art=document.querySelector('article'),V=[].slice.call(document.querySelectorAll('.vid'));
  if(!V.length||!art)return;
  var T=ku?{open:'Li vîdyoyê bi nivîsê re temaşe bike',follow:'Nivîs bi vîdyoyê re',big:'Mezintir',small:'Biçûktir',close:'Bigire',part:'Beş ',err:'Vîdyo venebû. Li ser YouTubeê veke'}
    :{open:'بینینی ڤیدیۆ لەگەڵ دەقەکە',follow:'دەق لەگەڵ ڤیدیۆ',big:'گەورەتر',small:'بچووکتر',close:'داخستن',part:'بەشی ',err:'ڤیدیۆکە نەکرایەوە. لە یوتیوب بیکەرەوە'};
  var ids=V.map(function(v){return v.dataset.v}),seg={},box,bar,scr,fol,siz,parts=[],yt=null,cur=null,vid=null,ready=false,want=0,follow=true,timer,H=0;
  ids.forEach(function(i){seg[i]=[]});
  // هەر کاتێک و پەڕەگرافەکانی دوای خۆی
  (function(){
    var g=null,wait=[];
    [].forEach.call(art.children,function(el){
      var a=el.querySelector('a.ts');
      if(a){
        var m=/youtu\.be\/([\w-]+)\?t=(\d+)/.exec(a.href);if(!m||!seg[m[1]])return;
        if(g)g.els=g.els.concat(wait);wait=[];
        g={t:+m[2],els:[el]};seg[m[1]].push(g);
      }else if(el.matches('.part,.vid')){wait=[];g=null}
      else if(g&&el.matches('p:not(.watch):not(.note):not(.src),ul,.q,.note'))wait.push(el);
    });
    ids.forEach(function(i){seg[i].sort(function(x,y){return x.t-y.t})});
  })();
  function mk(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;if(tag==='button')e.type='button';return e}
  function fit(){
    var h=box&&!box.hidden?box.offsetHeight:0,d=h-H;if(!d)return;
    document.body.style.paddingTop=h?h+'px':'';document.documentElement.style.scrollPaddingTop=h?h+16+'px':'';
    if(scrollY>0)scrollBy({top:d,behavior:'instant'});H=h;
  }
  function setF(v){follow=v;if(fol)fol.setAttribute('aria-pressed',v)}
  function gap(el){return el.getBoundingClientRect().top-H-Math.min(60,(innerHeight-H)*.12)}
  function show(el){
    var y=gap(el),near=Math.abs(y)<innerHeight*1.5&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
    scrollBy({top:y,behavior:near?'smooth':'instant'});
    // وێنەکان درەنگ دەکرێنەوە و شوێنەکە دەگۆڕن، بۆیە دووبارە ڕاست دەکرێتەوە
    [150,500,1000,1800,3000].forEach(function(ms){if(near&&ms<900)return;setTimeout(function(){if(follow&&cur===el&&!box.hidden&&Math.abs(gap(el))>12)scrollBy({top:gap(el),behavior:'instant'})},ms)});
  }
  function mark(el){
    if(el===cur)return;
    if(cur){cur.classList.remove('now');cur.removeAttribute('aria-current')}
    cur=el;if(el){el.classList.add('now');el.setAttribute('aria-current','true');if(follow)show(el)}
  }
  function at(s){
    var S=seg[vid]||[],k=-1;
    for(var i=0;i<S.length&&S[i].t<=s+.3;i++)k=i;
    if(k<0)return null;
    var g=S[k];if(g.els.length<2)return g.els[0];
    var end=k+1<S.length?S[k+1].t:(yt&&yt.getDuration&&yt.getDuration())||g.t+60;
    var n=g.els.map(function(e){return e.textContent.length}),all=n.reduce(function(a,b){return a+b},0),f=(s-g.t)/Math.max(1,end-g.t)*all,j=0;
    while(j<n.length-1&&f>=n[j]){f-=n[j];j++}
    return g.els[j];
  }
  function tick(){if(ready&&yt&&yt.getCurrentTime&&!box.hidden&&yt.getPlayerState()===1)mark(at(yt.getCurrentTime()))}
  function build(){
    box=mk('section','pl');box.setAttribute('aria-label',T.open);scr=mk('div','scr');bar=mk('div','bar');
    fol=mk('button','',T.follow);fol.onclick=function(){setF(!follow);if(follow&&cur)show(cur)};
    siz=mk('button','sz',T.big);siz.onclick=function(){var b=box.classList.toggle('big');siz.textContent=b?T.small:T.big;fit()};
    var x=mk('button','x',T.close);x.onclick=close;
    bar.append(fol);
    if(ids.length>1)ids.forEach(function(i,n){var b=mk('button','',T.part+(n+1));b.onclick=function(){setF(true);play(i,0)};parts.push(b);bar.append(b)});
    bar.append(siz,x);box.append(scr,bar);document.body.prepend(box);
    addEventListener('resize',fit);
    ['wheel','touchmove'].forEach(function(n){addEventListener(n,function(){if(!box.hidden&&follow)setF(false)},{passive:true})});
    addEventListener('keydown',function(e){if(box.hidden)return;if(e.key==='Escape')close();else if(/^(Page|Arrow)(Up|Down)$|^(Home|End)$/.test(e.key))setF(false)});
    setF(true);timer=setInterval(tick,300);
  }
  function close(){if(ready&&yt)yt.pauseVideo();mark(null);box.hidden=true;fit();var b=document.querySelector('.pv');if(b)b.focus({preventScroll:true})}
  function fail(){scr.innerHTML='';var a=mk('a','er',T.err);a.href='https://youtu.be/'+vid+'?t='+want;scr.append(a);yt=null;ready=false;api=0}
  var api=0;
  function load(){
    if(api)return;api=1;
    function go(){
      scr.innerHTML='<div></div>';
      yt=new YT.Player(scr.firstChild,{host:'https://www.youtube-nocookie.com',videoId:vid,width:'100%',height:'100%',
        playerVars:{autoplay:1,rel:0,playsinline:1,start:want,hl:ku?'ku':'ckb',origin:location.origin},
        events:{onReady:function(){ready=true;if(yt.getVideoData().video_id!==vid)yt.loadVideoById(vid,want);else{yt.seekTo(want,true);yt.playVideo()}}}});
    }
    if(window.YT&&YT.Player)return go();
    window.onYouTubeIframeAPIReady=go;
    var s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';s.onerror=fail;document.head.append(s);
  }
  function play(i,t){
    if(!box)build();
    if(box.hidden){box.hidden=false}
    fit();
    var same=i===vid;vid=i;want=t;
    parts.forEach(function(b,n){b.setAttribute('aria-pressed',ids[n]===i)});
    if(ready&&yt){if(same){yt.seekTo(t,true);yt.playVideo()}else yt.loadVideoById(i,t)}else load();
    mark(at(t));
  }
  var dl=document.querySelector('.hero a.btn[download]');
  if(dl){var b=mk('button','btn pv','▶ '+T.open);b.onclick=function(){setF(true);if(box&&vid&&ready){box.hidden=false;fit();yt.playVideo()}else play(ids[0],0)};dl.before(b,' ')}
  document.addEventListener('click',function(e){
    if(e.defaultPrevented||e.button||e.ctrlKey||e.metaKey||e.shiftKey||!e.target.closest)return;
    var t=e.target.closest('a.ts'),v=e.target.closest('.vid a'),m;
    if(t&&(m=/youtu\.be\/([\w-]+)\?t=(\d+)/.exec(t.href))&&seg[m[1]]){e.preventDefault();setF(true);play(m[1],+m[2])}
    else if(v){e.preventDefault();setF(true);play(v.parentNode.dataset.v,0)}
  });
});
