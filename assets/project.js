// Reveal each content block once, when it scrolls into view.
(function(){
  var motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  if(motion.matches||!('IntersectionObserver' in window))return;
  var blocks=document.querySelectorAll('main > section > :not(script):not(style), main > .research-intro, main > .overview');
  var observer=new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(!entry.isIntersecting)return;
      entry.target.classList.remove('reveal-pending');
      observer.unobserve(entry.target);
    });
  },{rootMargin:'0px 0px -32px 0px',threshold:0});
  blocks.forEach(function(block){
    // Do not conceal restored scroll positions or content already above the viewport.
    if(block.getBoundingClientRect().top<0)return;
    block.classList.add('scroll-reveal','reveal-pending');
    observer.observe(block);
  });
  function revealAll(){
    observer.disconnect();
    blocks.forEach(function(block){block.classList.remove('reveal-pending');});
  }
  if(motion.addEventListener)motion.addEventListener('change',function(event){
    if(event.matches)revealAll();
  });
  document.addEventListener('focusin',function(event){
    var block=event.target.closest('.reveal-pending');
    if(block){block.classList.remove('reveal-pending');observer.unobserve(block);}
  });
})();

// Expand the data from the center of each plot while the axes stay in place.
(function () {
  var chart = document.querySelector('.radar-chart');
  var motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!chart || motion.matches || !('IntersectionObserver' in window)) return;

  chart.classList.add('radar-pending');
  var observer = new IntersectionObserver(function (entries) {
    if (!entries[0].isIntersecting) return;
    chart.classList.replace('radar-pending', 'radar-entering');
    observer.disconnect();
  }, { threshold: 0.25 });
  observer.observe(chart);
})();

(function(){
  var hero=document.querySelector('.cinematic-hero');
  var reel=document.querySelector('.hero-mosaic');
  var reelGroup=reel.querySelector('.hero-reel-group');
  reelGroup.parentElement.appendChild(reelGroup.cloneNode(true));
  var visibleHeroVideos=new Set();
  var heroDownloads=new Map();
  var heroVideos=Array.prototype.slice.call(document.querySelectorAll('.hero-mosaic video'));
  var reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
  var saveData=navigator.connection&&navigator.connection.saveData;
  var heroVisible=true;

  var heroPlaying=false;
  var heroPlayAttempt=0;
  var heroDownloadsStarted=false;
  var heroDownloadFailed=false;
  var heroPageLoaded=document.readyState==='complete';
  function heroClipReady(v){
    return v.dataset.downloaded==='true'&&!v.error&&v.readyState>=2&&!v.seeking;
  }
  function pauseHeroMedia(){
    heroPlaying=false;heroPlayAttempt++;
    heroVideos.forEach(function(v){v.pause();});
  }
  // Fetch complete files: paused media preloading may stop before a clip is buffered.
  // Three workers also avoid flooding the local preview connection with requests.
  function downloadHeroMedia(){
    heroDownloadsStarted=true;
    var next=0;
    async function worker(){
      while(next<heroVideos.length&&!heroDownloadFailed){
        var v=heroVideos[next++];
        var source=v.dataset.src;
        if(!heroDownloads.has(source)){
          heroDownloads.set(source,fetch(source).then(async function(response){
            if(!response.ok)throw new Error('Hero clip HTTP '+response.status);
            return URL.createObjectURL(await response.blob());
          }));
        }
        var objectUrl=await heroDownloads.get(source);
        v.dataset.downloaded='true';
        v.preload='auto';v.loop=true;v.src=objectUrl;v.load();
      }
    }
    Promise.all([worker(),worker(),worker()]).catch(function(error){
      heroDownloadFailed=true;pauseHeroMedia();
      console.warn('Hero previews could not load; keeping still images.',error);
    });
  }
  function updateHeroMedia(){
    var enabled=!reduceMotion.matches&&!saveData;
    reel.dataset.paused=String(!enabled||!heroVisible||document.hidden||heroDownloadFailed);
    if(enabled&&heroPageLoaded&&!heroDownloadsStarted)downloadHeroMedia();
    if(!enabled||!heroVisible||document.hidden||heroDownloadFailed){
      if(heroPlaying)pauseHeroMedia();
      return;
    }
    if(!heroVideos.length||!heroVideos.every(heroClipReady))return;
    heroPlaying=true;
    var attempt=++heroPlayAttempt;
    heroVideos.forEach(function(v){if(!visibleHeroVideos.has(v))v.pause();});
    Promise.all(Array.from(visibleHeroVideos).map(function(v){return v.play();})).catch(function(){
      if(attempt===heroPlayAttempt)pauseHeroMedia();
    });
  }
  heroVideos.forEach(function(v){
    ['loadeddata','canplay','canplaythrough','seeked'].forEach(function(event){
      v.addEventListener(event,updateHeroMedia);
    });
    v.addEventListener('error',function(){heroDownloadFailed=true;pauseHeroMedia();});
    // Native looping seeks internally. It must not stop the other preview clips.
    v.addEventListener('waiting',function(){
      if(heroPlaying&&!v.seeking&&v.readyState<2)pauseHeroMedia();
    });
  });
  window.addEventListener('load',function(){heroPageLoaded=true;updateHeroMedia();},{once:true});
  if('IntersectionObserver' in window){
    var previewObserver=new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting)visibleHeroVideos.add(entry.target);
        else visibleHeroVideos.delete(entry.target);
      });
      updateHeroMedia();
    });
    heroVideos.forEach(function(v){previewObserver.observe(v);});
    new IntersectionObserver(function(entries){
      heroVisible=entries[0].isIntersecting;
      updateHeroMedia();
    },{threshold:.04}).observe(hero);
  }
  else heroVideos.forEach(function(v){visibleHeroVideos.add(v);});
  document.addEventListener('visibilitychange',updateHeroMedia);
  if(reduceMotion.addEventListener)reduceMotion.addEventListener('change',updateHeroMedia);
  updateHeroMedia();


  var top=document.querySelector('nav.top');
  // Use the actual navigation height when the menu wraps.
  function updateNavHeight(){
    document.documentElement.style.setProperty('--nav-height',Math.ceil(top.getBoundingClientRect().height)+'px');
  }
  new ResizeObserver(updateNavHeight).observe(top);
  updateNavHeight();
  window.addEventListener('resize',updateNavHeight);
  var setNav=function(){top.classList.toggle('scrolled',window.scrollY>Math.max(120,window.innerHeight*.68));};
  window.addEventListener('scroll',setNav,{passive:true});setNav();
})();

// Mark the nearest contents entry, including individual comparison examples.
(function(){
  var links=Array.from(document.querySelectorAll('nav.top a[href^="#"]'));
  var entries=links.map(function(link){return {link:link,target:document.getElementById(link.hash.slice(1))};}).filter(function(entry){return entry.target;});
  var pending=false;
  function update(){
    pending=false;
    var active=null;
    var nearest=-Infinity;
    var offset=document.querySelector('nav.top').getBoundingClientRect().height+80;
    entries.forEach(function(entry){
      var position=entry.target.getBoundingClientRect().top;
      if(position<=offset&&position>=nearest){active=entry;nearest=position;}
    });
    entries.forEach(function(entry){if(entry===active)entry.link.setAttribute('aria-current','location');else entry.link.removeAttribute('aria-current');});
  }
  function schedule(){if(!pending){pending=true;requestAnimationFrame(update);}}
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule);
  window.addEventListener('load',schedule);
  update();
})();

// Keep annotation stages and task metrics in place, with keyboard-accessible tabs.
(function(){
  document.querySelectorAll('[data-benchmark-tabs]').forEach(function(explorer){
    var tabs=Array.from(explorer.querySelectorAll('[role="tab"]'));
    function select(tab,focus){
      tabs.forEach(function(other){
        var active=other===tab;
        other.setAttribute('aria-selected',String(active));
        other.tabIndex=active?0:-1;
        document.getElementById(other.getAttribute('aria-controls')).hidden=!active;
      });
      if(focus)tab.focus();
    }
    tabs.forEach(function(tab,index){
      tab.addEventListener('click',function(){select(tab,false);});
      tab.addEventListener('keydown',function(event){
        var next;
        if(event.key==='ArrowRight')next=(index+1)%tabs.length;
        else if(event.key==='ArrowLeft')next=(index+tabs.length-1)%tabs.length;
        else if(event.key==='Home')next=0;
        else if(event.key==='End')next=tabs.length-1;
        else return;
        event.preventDefault();select(tabs[next],true);
      });
    });
  });
})();
