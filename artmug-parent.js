/* TOKIYA 아트머그 연동 스크립트 (테마 없음).
   아트머그 페이지 자체(상단바/프로필/상세·가격/문의·후기 등)는 건드리지 않고
   원래 아트머그 모습 그대로 둔다. 이 파일은 상세페이지 본문(iframe) 연동만 한다:
   높이 자동 조절, 부모 화면 위치 전달, 앵커 스크롤, 모달 스크롤 잠금,
   부모 고정 하단바, 본문 표시 보장, 휴대폰 PC 경로 -> 모바일 페이지 이동. */

/* TOKIYA iframe 연동: 높이 자동 조절, 부모 화면 위치 전달, 앵커 스크롤, 모달 스크롤 잠금.
   하단바는 iframe 자식이 아니라 부모 페이지에 직접 position:fixed로 고정한다.
   자식이 postMessage로 받은 스크롤 위치를 따라 배치하면 메시지 전달이 한 프레임씩
   늦어 스크롤과 어긋나며 뚝뚝 끊긴다. 부모 고정 바는 브라우저가 스크롤과 같은
   프레임에 합성하므로 끊김이 없다. 도킹(본문 끝에서 함께 올라감)과 스크롤 스파이만
   부모 스크롤 핸들러(rAF)에서 transform으로 처리한다. */
(function(){
  'use strict';
  var ORIGIN = 'https://namabirukudasai.github.io';
  function frame(){ return document.getElementById('tokiya-frame'); }
  /* 애니 영상 자동재생 권한: 본문 iframe에 autoplay 권한이 없으면 안쪽 유튜브가
     재생 버튼을 한 번 더 눌러야 재생된다. 로더가 iframe 주소를 넣기 전에
     이 스크립트가 먼저 실행되므로, 여기서 권한을 붙여두면 바로 재생된다.
     이미 주소가 들어간 뒤라면 권한 적용을 위해 한 번만 다시 불러온다. */
  function grantAutoplay(){
    var f = frame();
    if(!f) return;
    var allow = f.getAttribute('allow') || '';
    if(/(^|;)\s*autoplay\b/.test(allow)) return;
    f.setAttribute('allow', (allow ? allow + '; ' : '') + 'autoplay; encrypted-media; picture-in-picture; fullscreen');
    f.setAttribute('allowfullscreen', '');
    if(f.src){
      var src = f.src;
      f.src = 'about:blank';
      setTimeout(function(){ f.src = src; }, 0);
    }
  }
  grantAutoplay();
  function sendViewport(){
    var f = frame();
    if(!f || !f.contentWindow) return;
    var r = f.getBoundingClientRect();
    var vv = window.visualViewport;
    f.contentWindow.postMessage({
      type:'tokiya:viewport',
      top: -r.top + (vv ? vv.offsetTop : 0),
      height: (vv && vv.height) || window.innerHeight || document.documentElement.clientHeight
    }, ORIGIN);
  }

  /* ----- 부모 고정 하단바 ----- */
  var NAV = [['schedule','작업일정'],['notice','공지사항'],['quote','견적확인'],['inquiry','문의양식'],['portfolio','포트폴리오']];
  var bar = null, pill = null, barLinks = [], sectionTops = null, topOffset = 0;
  var modalOpen = false, lockUntil = 0, spyArmed = false, initialTop = null, activeLink = null;
  var BAR_CSS = [
    "@import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.css');",
    '#tk-parent-bar{position:fixed !important;left:18px !important;right:18px !important;bottom:calc(18px + max(env(safe-area-inset-bottom,0px),0px)) !important;max-width:680px !important;margin:0 auto !important;padding:6px !important;background:#111 !important;color:#fff !important;border:none !important;border-radius:999px !important;box-shadow:0 6px 14px rgba(23,19,33,.28) !important;display:grid !important;grid-template-columns:repeat(5,minmax(0,1fr)) clamp(38px,11vw,44px) !important;text-align:center !important;font-family:\'Pretendard Variable\',Pretendard,-apple-system,\'Apple SD Gothic Neo\',\'Noto Sans KR\',sans-serif !important;font-size:clamp(9px,2.6vw,12px) !important;font-weight:700 !important;letter-spacing:-.04em !important;line-height:1.4 !important;z-index:99990 !important;box-sizing:border-box !important;-webkit-tap-highlight-color:transparent;animation:tkBarFade .6s ease-out .4s backwards}',
    '@keyframes tkBarFade{from{opacity:0}to{opacity:1}}',
    '#tk-parent-bar a{color:#fff !important;text-decoration:none !important;padding:10px 2px !important;border-radius:999px !important;display:flex !important;align-items:center !important;justify-content:center !important;min-height:40px !important;position:relative !important;z-index:1 !important;white-space:nowrap !important;box-sizing:border-box !important;transition:color .3s,background .3s !important}',
    '#tk-parent-bar .tk-bar-top{background:rgba(255,255,255,.08) !important;line-height:1 !important;padding:0 !important;align-self:center !important;min-height:38px !important;height:38px !important}',
    '#tk-parent-bar .tk-bar-top:hover{background:rgba(255,255,255,.16) !important}',
    '#tk-parent-bar .tk-bar-arrow{color:#ff8fab !important;font-size:16px !important;line-height:1 !important;font-weight:800 !important}',
    '#tk-parent-bar .tk-bar-pill{position:absolute !important;top:6px !important;left:0 !important;height:calc(100% - 12px) !important;border-radius:999px !important;background:linear-gradient(90deg,#ff7a59,#ff2e93) !important;z-index:0 !important;pointer-events:none !important;transition:transform .5s cubic-bezier(.65,0,.25,1.15),width .5s cubic-bezier(.65,0,.25,1.15) !important}',
    '@media(max-width:360px){#tk-parent-bar{left:16px !important;right:16px !important;grid-template-columns:repeat(5,minmax(0,1fr)) 38px !important;font-size:9.5px !important}}',
    '@media(max-width:340px){#tk-parent-bar{grid-template-columns:repeat(5,minmax(0,1fr)) 36px !important;font-size:8.8px !important}#tk-parent-bar .tk-bar-top{min-height:36px !important;height:36px !important}}',
    '@media(prefers-reduced-motion:reduce){#tk-parent-bar{animation:none !important}#tk-parent-bar .tk-bar-pill{transition:none !important}}'
  ].join('\n');
  function movePill(link, instant){
    if(!link || !pill) return;
    activeLink = link;
    if(instant) pill.style.transition = 'none';
    pill.style.width = link.offsetWidth + 'px';
    pill.style.transform = 'translateX(' + link.offsetLeft + 'px)';
    if(instant) requestAnimationFrame(function(){ pill.style.transition = ''; });
  }
  function frameDocTop(){
    var f = frame();
    return f ? f.getBoundingClientRect().top + (window.scrollY || window.pageYOffset || 0) : 0;
  }
  function ensureBar(){
    grantAutoplay();
    if(bar || !frame() || !document.body) return;
    var css = document.getElementById('tk-parent-bar-style');
    if(!css){
      css = document.createElement('style');
      css.id = 'tk-parent-bar-style';
      css.textContent = BAR_CSS;
      (document.head || document.documentElement).appendChild(css);
    }
    bar = document.createElement('nav');
    bar.id = 'tk-parent-bar';
    pill = document.createElement('span');
    pill.className = 'tk-bar-pill';
    pill.setAttribute('aria-hidden', 'true');
    bar.appendChild(pill);
    NAV.forEach(function(item, idx){
      var a = document.createElement('a');
      a.href = '#' + item[0];
      a.textContent = item[1];
      a.addEventListener('click', function(e){
        e.preventDefault();
        spyArmed = true;
        lockUntil = Date.now() + 1200;
        movePill(a);
        var top = sectionTops && isFinite(sectionTops[idx]) ? sectionTops[idx] : 0;
        window.scrollTo({top: Math.max(0, frameDocTop() + top - 24), behavior:'smooth'});
        a.blur();
      });
      bar.appendChild(a);
      barLinks.push(a);
    });
    var topBtn = document.createElement('a');
    topBtn.className = 'tk-bar-top';
    topBtn.href = '#top';
    topBtn.setAttribute('aria-label', '맨 위로');
    topBtn.innerHTML = '<span class="tk-bar-arrow" aria-hidden="true">\u2191</span>';
    topBtn.addEventListener('click', function(e){
      e.preventDefault();
      window.scrollTo({top: Math.max(0, frameDocTop() + topOffset - 24), behavior:'smooth'});
      topBtn.blur();
    });
    bar.appendChild(topBtn);
    document.body.appendChild(bar);
    movePill(barLinks[0], true); /* 기본 활성: 작업일정 */
    updateBar();
  }
  function updateBar(){
    if(!bar) return;
    var f = frame();
    if(!f) return;
    var r = f.getBoundingClientRect();
    var vh = window.innerHeight || document.documentElement.clientHeight;
    /* 도킹: iframe 끝이 화면 아래쪽보다 위로 올라오면 그만큼 바를 올려
       본문 끝 위치에 머문 채 페이지와 함께 올라가게 한다(문의 영역 안 가림). */
    var shift = Math.min(0, r.bottom - vh);
    bar.style.transform = shift < 0 ? 'translate3d(0,' + shift.toFixed(2) + 'px,0)' : '';
    /* 본문이 아직 화면에 닿지 않았거나 갤러리 모달이 열렸으면 숨긴다 */
    bar.style.visibility = (modalOpen || r.top > vh - 88) ? 'hidden' : '';
    /* 스크롤 스파이. 첫 실제 스크롤 전에는 작업일정 고정 */
    var viewTop = -r.top;
    if(initialTop === null) initialTop = viewTop;
    if(Math.abs(viewTop - initialTop) > 4) spyArmed = true;
    if(spyArmed && Date.now() >= lockUntil && sectionTops){
      var line = viewTop + vh * 0.4;
      var active = null;
      barLinks.forEach(function(a, idx){
        if(sectionTops[idx] <= line) active = a;
      });
      if(active && active !== activeLink) movePill(active);
    }
  }

  /* 아트머그 문의창 열기: 문의 작성 페이지로 이동한다.
     모바일 페이지(/m/...)에서 열렸으면 모바일 주소, 그 외에는 PC 주소.
     (본문 버튼은 링크로 직접 이동하고, 이건 옛 본문이 보낸 메시지 대비용) */
  function openQna(){
    location.href = /^\/m(\/|$)/.test(location.pathname || '')
      ? 'https://artmug.kr/m/index.php?channel=qna_write&number=18486'
      : 'https://artmug.kr/index.php?channel=qna_write&number=18486';
  }

  var ticking = false;
  function schedule(){
    if(ticking) return;
    ticking = true;
    requestAnimationFrame(function(){ ticking = false; sendViewport(); updateBar(); });
  }
  window.addEventListener('message', function(e){
    if(e.origin !== ORIGIN) return;
    var d = e.data || {};
    var f = frame();
    if(d.type === 'tokiya:height' && f && +d.height > 0){
      f.style.height = Math.ceil(+d.height) + 'px';
      ensureBar();
      schedule();
    }else if(d.type === 'tokiya:sections' && Array.isArray(d.tops)){
      sectionTops = d.tops.map(function(v){ return +v; });
      topOffset = +d.top || 0;
      ensureBar();
      schedule();
    }else if(d.type === 'tokiya:scrollTo' && f){
      var y = f.getBoundingClientRect().top + (window.scrollY || window.pageYOffset || 0) + (+d.top || 0);
      window.scrollTo({top:y, behavior:'smooth'});
    }else if(d.type === 'tokiya:modal'){
      modalOpen = !!d.open;
      document.documentElement.style.overflow = d.open ? 'hidden' : '';
      schedule();
      /* 모달이 열리며 모바일 툴바가 접히면 보이는 높이가 바뀌므로 다시 보낸다 */
      if(d.open){ setTimeout(schedule, 120); setTimeout(schedule, 400); }
    }else if(d.type === 'tokiya:open-qna'){
      openQna();
    }else if(d.type === 'tokiya:ready'){
      var fb = document.getElementById('tokiya-fallback');
      if(fb) fb.style.display = 'none';
      ensureBar();
      schedule();
    }
  });
  window.addEventListener('scroll', schedule, {passive:true});
  if(window.visualViewport){
    window.visualViewport.addEventListener('resize', schedule);
    window.visualViewport.addEventListener('scroll', schedule);
  }
  window.addEventListener('resize', function(){
    schedule();
    if(activeLink) movePill(activeLink, true);
  });
  window.addEventListener('load', function(){ ensureBar(); schedule(); });
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ ensureBar(); schedule(); });
  [300,1000,2500].forEach(function(ms){ setTimeout(function(){ ensureBar(); schedule(); }, ms); });
  ensureBar();
  schedule();
})();

/* 본문 표시 보장: 상세 영역이 접힌 상태면 iframe 본문이 통째로 안 보이므로
   iframe과 그 조상 컨테이너(#detailViews까지)만 펼쳐 보이게 한다.
   그 외 아트머그 요소는 건드리지 않는다. */
(function(){
  'use strict';
  function show(){
    try{
      var f = document.getElementById('tokiya-frame');
      if(!f) return;
      f.style.setProperty('display','block','important');
      f.style.setProperty('width','100%','important');
      f.style.setProperty('border','0','important');
      f.style.setProperty('visibility','visible','important');
      f.style.setProperty('opacity','1','important');
      var el = f.parentElement;
      while(el && el !== document.body){
        el.style.setProperty('display','block','important');
        el.style.setProperty('height','auto','important');
        el.style.setProperty('max-height','none','important');
        el.style.setProperty('overflow','visible','important');
        el.style.setProperty('visibility','visible','important');
        el.style.setProperty('opacity','1','important');
        if(el.id === 'detailViews') break;
        el = el.parentElement;
      }
    }catch(e){}
  }
  show();
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', show);
  window.addEventListener('load', show);
  [300,1000,2500,5000].forEach(function(ms){ setTimeout(show, ms); });
})();

/* 모바일 이동: 휴대폰에서 PC 페이지(/index.php)로 열리면 아트머그 원래
   모바일 페이지(/m/...)로 보낸다. 모바일 페이지 자체는 손대지 않는다.
   서버가 PC로 되돌리면(PC버전 선택 등) 무한 이동을 막고 그대로 둔다. */
(function(){
  'use strict';
  try{
    var path = location.pathname || '';
    if(/^\/m(\/|$)/.test(path)) return;
    var ua = navigator.userAgent || '';
    var isPhone = /Android.*Mobile|iPhone|iPod|Windows Phone/i.test(ua) ||
      ((navigator.maxTouchPoints || 0) > 0 && Math.min(screen.width || 9999, screen.height || 9999) < 768);
    if(!isPhone) return;
    var key = 'tk-m-redirect:' + path + location.search;
    try{
      if(sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, '1');
    }catch(e){}
    location.replace('/m' + path + location.search + location.hash);
  }catch(e){}
})();
