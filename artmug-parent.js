/* TOKIYA 아트머그 연동 스크립트 (테마 없음).
   아트머그 페이지 자체(상단바/프로필/상세·가격/문의·후기 등)는 건드리지 않고
   원래 아트머그 모습 그대로 둔다. 이 파일은 상세페이지 본문(iframe) 연동만 한다:
   높이 자동 조절, 부모 화면 위치 전달, 앵커 스크롤, 모달 스크롤 잠금,
   본문 표시 보장, 휴대폰 PC 경로 -> 모바일 페이지 이동.
   하단바는 본문(iframe) 안에 있고, 부모 화면 위치를 받아 자식이 배치한다. */

/* TOKIYA iframe 연동: 높이 자동 조절, 부모 화면 위치 전달, 앵커 스크롤, 모달 스크롤 잠금.
   하단바는 원래대로 본문(iframe) 안에 두고, 부모가 스크롤 위치를 postMessage로
   보내면 자식이 프레임당 1회(rAF) 배치한다. */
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
  var lastTop = null, lastHeight = null, lastLayout = null, lastFrame = null;
  /* 모바일 스크롤 핫패스에서 getBoundingClientRect()를 읽으면 부모 페이지
     레이아웃을 강제로 동기화해 프레임이 떨어진다. iframe 문서상 위치/높이는
     캐시해두고(로드·리사이즈·높이 변경·주기 점검 때만 갱신), 스크롤 때는
     scrollY와 visualViewport 값만으로 계산해 레이아웃 읽기를 없앤다. */
  var frameDocTop = null, frameHeightCache = 0;
  function refreshFrameCache(){
    var f = frame();
    if(!f) return;
    var r = f.getBoundingClientRect();
    frameDocTop = r.top + (window.scrollY || window.pageYOffset || 0);
    frameHeightCache = r.height;
  }
  function sendViewport(){
    var f = frame();
    if(!f || !f.contentWindow) return;
    if(frameDocTop === null) refreshFrameCache();
    var vv = window.visualViewport;
    var top = (window.scrollY || window.pageYOffset || 0) - frameDocTop + (vv ? vv.offsetTop : 0);
    var height = (vv && vv.height) || window.innerHeight || document.documentElement.clientHeight;
    /* PC에서 visualViewport 높이가 실제 화면보다 작게 잡히면 갤러리 모달
       하단이 잘려 보이므로 레이아웃 높이도 함께 보낸다. iframe 실제 높이도
       보내 자식이 모달·하단바를 iframe 경계 안에서 배치하게 한다. */
    var layoutHeight = window.innerHeight || document.documentElement.clientHeight || height;
    var frameHeight = frameHeightCache;
    if(top === lastTop && height === lastHeight && layoutHeight === lastLayout && frameHeight === lastFrame) return;
    lastTop = top; lastHeight = height; lastLayout = layoutHeight; lastFrame = frameHeight;
    f.contentWindow.postMessage({type:'tokiya:viewport', top:top, height:height, layoutHeight:layoutHeight, frameHeight:frameHeight}, ORIGIN);
  }

  /* 아트머그 문의창 열기: 문의 작성 페이지로 이동한다.
     모바일 페이지(/m/...)에서 열렸으면 모바일 주소, 그 외에는 PC 주소.
     (본문 버튼은 링크로 직접 이동하고, 이건 옛 본문이 보낸 메시지 대비용) */
  function openQna(){
    location.href = /^\/m(\/|$)/.test(location.pathname || '')
      ? 'https://artmug.kr/m/index.php?channel=qna_write&number=18486'
      : 'https://artmug.kr/index.php?channel=qna_write&number=18486';
  }

  /* 갤러리 열 때 본문(iframe) 하단이 화면 안에 들어와 있으면(더보기 전처럼
     본문이 짧을 때) 모달이 보이는 구간 높이에 갇혀 하단이 잘리고 비율이
     눌린다. 더보기 후처럼 전체 높이로 보이도록, 잠금 전에 부모 페이지를
     위로 올려 본문 하단을 화면 하단에 맞춘다. 닫으면 원래 위치로 되돌린다. */
  var savedScrollY = null;
  function scrollInstant(y){
    try{ window.scrollTo({top:y, behavior:'instant'}); }
    catch(e){ window.scrollTo(0, y); }
  }
  function alignFrameBottom(f){
    if(!f) return;
    var r = f.getBoundingClientRect();
    var vv = window.visualViewport;
    var visibleTop = vv ? vv.offsetTop : 0;
    var visibleBottom = vv ? vv.offsetTop + vv.height
      : (window.innerHeight || document.documentElement.clientHeight);
    if(r.height > visibleBottom - visibleTop && r.top < visibleTop && r.bottom < visibleBottom - 1){
      savedScrollY = window.scrollY || window.pageYOffset || 0;
      scrollInstant(savedScrollY + (r.bottom - visibleBottom));
    }
  }
  var ticking = false;
  function schedule(){
    if(ticking) return;
    ticking = true;
    requestAnimationFrame(function(){ ticking = false; grantAutoplay(); refreshFrameCache(); sendViewport(); });
  }
  window.addEventListener('message', function(e){
    if(e.origin !== ORIGIN) return;
    var d = e.data || {};
    var f = frame();
    if(d.type === 'tokiya:height' && f && +d.height > 0){
      f.style.height = Math.ceil(+d.height) + 'px';
      frameHeightCache = Math.ceil(+d.height);
      schedule();
    }else if(d.type === 'tokiya:scrollTo' && f){
      var y = f.getBoundingClientRect().top + (window.scrollY || window.pageYOffset || 0) + (+d.top || 0);
      window.scrollTo({top:y, behavior:'smooth'});
    }else if(d.type === 'tokiya:modal'){
      if(d.open) alignFrameBottom(f);
      document.documentElement.style.overflow = d.open ? 'hidden' : '';
      if(!d.open && savedScrollY !== null){
        scrollInstant(savedScrollY);
        savedScrollY = null;
      }
      schedule();
      /* 모달이 열리며 모바일 툴바가 접히면 보이는 높이가 바뀌므로 다시 보낸다 */
      if(d.open){ setTimeout(schedule, 120); setTimeout(schedule, 400); }
    }else if(d.type === 'tokiya:open-qna'){
      openQna();
    }else if(d.type === 'tokiya:ready'){
      var fb = document.getElementById('tokiya-fallback');
      if(fb) fb.style.display = 'none';
      schedule();
    }
  });
  /* 스크롤은 rAF를 거치지 않고 즉시 보낸다. 부모 rAF + 자식 rAF로 두 프레임
     늦던 하단바 배치를 한 프레임으로 줄인다 (자식이 프레임당 1회로 합친다). */
  window.addEventListener('scroll', sendViewport, {passive:true});
  if(window.visualViewport){
    window.visualViewport.addEventListener('resize', schedule);
    window.visualViewport.addEventListener('scroll', sendViewport, {passive:true});
  }
  /* iframe 위쪽 아트머그 콘텐츠 높이가 바뀌면 캐시한 문서 위치가 어긋나므로
     스크롤과 무관하게 주기적으로만 다시 재고, 바뀐 경우에만 전송한다 */
  setInterval(function(){
    var before = frameDocTop;
    refreshFrameCache();
    if(before !== frameDocTop) sendViewport();
  }, 2000);
  window.addEventListener('resize', schedule);
  window.addEventListener('load', schedule);
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', schedule);
  [300,1000,2500].forEach(function(ms){ setTimeout(schedule, ms); });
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
  /* 본문 iframe 밖에 남은 옛 하단바 복제본이 맨 하단에 두 줄 텍스트로
     보이지 않게 제거한다. 실제 하단바는 iframe 안에만 있다. */
  function removeStrayBar(){
    try{
      if(!document.getElementById('tokiya-frame')) return;
      var stray = document.querySelectorAll('#bottomBar, [data-tokiya~="bottom-bar"]');
      Array.prototype.forEach.call(stray, function(el){
        if(el.id !== 'tokiya-frame') el.style.setProperty('display','none','important');
      });
      var links = document.querySelectorAll('a[href="#schedule"]');
      Array.prototype.forEach.call(links, function(a){
        if((a.textContent || '').trim() !== '작업일정') return;
        var box = a.parentElement;
        if(box && /공지사항/.test(box.textContent || '') && /포트폴리오/.test(box.textContent || '')){
          box.style.setProperty('display','none','important');
        }
      });
    }catch(e){}
  }
  function showAll(){ show(); removeStrayBar(); }
  showAll();
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', showAll);
  window.addEventListener('load', showAll);
  [300,1000,2500,5000].forEach(function(ms){ setTimeout(showAll, ms); });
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
