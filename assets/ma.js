/* Mind Anchor shared site shell. One header and one footer for every page on mindanchors.com.
   Use on any page:
     <link rel="stylesheet" href="/assets/ma.css">
     <div id="ma-header"></div> ... page ... <div id="ma-footer"></div>
     <script src="/assets/ma.js" defer></script>
   Edit the links here once; every section of the site follows. */
(function(){
  document.documentElement.classList.add('js');
  var NAV=[
    ['Topics','/#topics'],
    ['Knowledge','/Articles/'],
    ['Workbooks','/Forms/'],
    ['Frameworks','/Framework/'],
    ['Newsletter','/Newsletters/'],
    ['Podcast','https://open.spotify.com/show/4EY61ZqClzejM2TSEPNyN9']
  ];
  var CTA=['Work with Mind Anchor','/Enquiry/'];
  var FOOT=[
    ['Knowledge',[['Topics and Episodes','/#topics'],['Articles','/Articles/'],['Frameworks','/Framework/'],['Workbooks and Self-checks','/Forms/'],['Newsletter','/Newsletters/']]],
    ['Follow',[['Instagram','https://www.instagram.com/mind.anchor_jai/'],['LinkedIn','https://www.linkedin.com/in/jainakra'],['YouTube','https://www.youtube.com/@MindAnchor_Jai'],['X','https://x.com/MindAnchor_Jai'],['Spotify','https://open.spotify.com/show/4EY61ZqClzejM2TSEPNyN9']]],
    ['Mind Anchor',[['Work with Mind Anchor','/Enquiry/'],['Contact','/Enquiry/#contact'],['Privacy notice','/privacy/'],['Terms','/terms/'],['Refund and cancellation policy','/refunds/'],['Delivery policy','/delivery/']]]
  ];
  var EMBLEM='/assets/emblem.svg';
  var path=location.pathname;
  function cur(href){return href.charAt(0)==='/'&&href.length>1&&href.indexOf('#')<0&&path.indexOf(href)===0?' aria-current="page"':''}
  function ext(href){return /^https?:/.test(href)?' target="_blank" rel="noopener"':''}

  var h=document.getElementById('ma-header');
  if(h){
    h.outerHTML='<header class="ma-top"><div class="ma-in">'+
      '<a class="ma-lock" href="/" aria-label="Mind Anchor, home"><img src="'+EMBLEM+'" alt=""><span class="ma-wm">MIND ANCHOR</span></a>'+
      '<button class="ma-menu" type="button" aria-expanded="false" aria-controls="ma-nav">Menu</button>'+
      '<nav class="ma-nav" id="ma-nav" aria-label="Main">'+
      NAV.map(function(n){return '<a href="'+n[1]+'"'+cur(n[1])+ext(n[1])+'>'+n[0]+'</a>'}).join('')+
      '<a class="ma-cta" href="'+CTA[1]+'"'+cur(CTA[1])+'>'+CTA[0]+'</a></nav></div><div class="ma-prog"></div></header>';
    var btn=document.querySelector('.ma-menu'),nav=document.getElementById('ma-nav');
    btn.addEventListener('click',function(){var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
    nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');btn.setAttribute('aria-expanded','false')}});
    var prog=document.querySelector('.ma-prog');
    addEventListener('scroll',function(){var d=document.documentElement,m=d.scrollHeight-d.clientHeight;prog.style.width=(m>0?d.scrollTop/m*100:0)+'%'},{passive:true});
  }

  var f=document.getElementById('ma-footer');
  if(f){
    f.outerHTML='<footer class="ma-foot"><div class="ma-in">'+
      '<div class="ma-stack"><img src="'+EMBLEM+'" alt="Mind Anchor emblem"><span class="ma-wm">MIND ANCHOR</span><span class="ma-tagline">See the pattern. Choose the path.</span></div>'+
      FOOT.map(function(c){return '<div><h4>'+c[0]+'</h4>'+c[1].map(function(l){return '<a href="'+l[1]+'"'+ext(l[1])+'>'+l[0]+'</a>'}).join('')+'</div>'}).join('')+
      '<div class="ma-base"><span>© '+new Date().getFullYear()+' Mind Anchor · Lucknow, India</span><span>Patterns, not therapy or diagnosis.</span></div></div></footer>';
  }

  /* reveal on scroll and count-up, for any page that uses class rv / data-count */
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function countUp(el){var n=+el.dataset.count,t0=null;if(!n||reduce)return;function s(t){t0=t0||t;var p=Math.min((t-t0)/1400,1);el.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(s)}requestAnimationFrame(s)}
  function init(){
    var els=document.querySelectorAll('.rv');
    if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;e.target.classList.add('in');e.target.querySelectorAll('[data-count]').forEach(countUp);if(e.target.dataset.count)countUp(e.target);io.unobserve(e.target)})},{threshold:.15});
    els.forEach(function(e){io.observe(e)});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
