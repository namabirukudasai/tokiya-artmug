/* TOKIYA 아트머그 연동 스크립트 (테마 없음).
   아트머그 페이지 자체(상단바/프로필/상세·가격/문의·후기 등)는 건드리지 않고
   원래 아트머그 모습 그대로 둔다. 이 파일은 상세페이지 본문(iframe) 연동만 한다:
   높이 자동 조절, 부모 화면 위치 전달, 앵커 스크롤, 모달 스크롤 잠금,
   본문 표시 보장, 휴대폰 PC 경로 -> 모바일 페이지 이동.
   하단바는 PC에서 본문(iframe) 안에 있고, 모바일(좁은 뷰포트)에서는
   부모 페이지에 fixed로 붙여 스크롤과 합성 스레드에서 같이 움직인다. */

/* TOKIYA iframe 연동: 높이 자동 조절, 부모 화면 위치 전달, 앵커 스크롤, 모달 스크롤 잠금.
   PC 하단바는 본문(iframe) 안에 두고 부모가 스크롤 위치를 postMessage로 보내면
   자식이 배치한다. 모바일 하단바는 아래 부모 고정 바가 담당한다. */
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
  var lastTop = null, lastHeight = null, lastLayout = null, lastFrame = null, lastMobile = null;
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
    var mobileBar = isMobileBar() && !!parentBar && document.contains(parentBar) && lastBarDisplay === 'flex';
    if(top === lastTop && height === lastHeight && layoutHeight === lastLayout && frameHeight === lastFrame && mobileBar === lastMobile) return;
    lastTop = top; lastHeight = height; lastLayout = layoutHeight; lastFrame = frameHeight; lastMobile = mobileBar;
    f.contentWindow.postMessage({type:'tokiya:viewport', top:top, height:height, layoutHeight:layoutHeight, frameHeight:frameHeight, mobileBar:mobileBar}, ORIGIN);
  }


  /* 모바일 부모 고정 하단바: 본문 안 바를 postMessage로 옮기는 방식은
     스크롤보다 한 프레임 늦어 모바일에서 끊긴다. 좁은 뷰포트(<900px,
     아트머그 모바일 페이지 포함)에서는 바를 부모 페이지에 position:fixed로
     붙여 합성 스레드에서 스크롤과 같이 움직이게 하고, 자식 바는 숨긴다
     (viewport 메시지의 mobileBar 플래그). PC에서는 부모 바를 숨기고
     본문 바를 그대로 쓴다. 메일 버전 홈페이지 임베드는 이 스크립트를
     쓰지 않으므로 부모 바가 뜨지 않는다. */
  function isMobileBar(){
    if((window.innerWidth || 9999) < 900) return true;
    /* 아트머그 모바일 페이지가 고정 레이아웃 뷰포트(예: 980px)를 쓰면
       innerWidth만으로는 모바일 판정이 안 돼 부모 바도 본문 바도 안 보인다.
       모바일 경로/휴대폰 UA/터치+작은 화면이면 너비와 무관하게 모바일로 본다. */
    if(/^\/m(\/|$)/.test(location.pathname || '')) return true;
    var ua = navigator.userAgent || '';
    if(/Android.*Mobile|iPhone|iPod|Windows Phone/i.test(ua)) return true;
    return (navigator.maxTouchPoints || 0) > 0 &&
      Math.min(screen.width || 9999, screen.height || 9999) < 768;
  }
  var parentBar = null, parentPill = null, parentLinks = [], parentActive = 'schedule';
  var modalOpen = false, lastBarShift = null, lastBarVis = null, lastBarDisplay = null;
  /* 부모 바 스타일은 전부 인라인으로 붙인다. 아트머그 모바일 페이지에서는
     스크립트로 만든 <style> 요소가 적용되지 않아(고정 위치/배경/열 구성이
     통째로 빠짐) 바가 본문 끝에 배경 없는 세로 텍스트 목록으로 보였다.
     인라인 스타일은 그 환경에서도 적용되므로 스타일 요소에 의존하지 않는다. */
  function setImp(el, prop, val){ el.style.setProperty(prop, val, 'important'); }
  /* 바 크기는 visualViewport 실측으로 정한다. 아트머그 모바일 페이지의
     레이아웃 뷰포트가 화면보다 넓게 잡히면 left/right만으로는 바가 화면
     밖으로 넘치고 마지막 항목이 잘리며 맨 위로 버튼이 두 번째 줄로
     내려간다(2026-12-21 실기기 확인). 보이는 너비에서 좌우 여백을 뺀
     값을 너비로 직접 주고, 배율(scale)이 1보다 작으면 그만큼 키워
     화면상 크기가 일정하게 보이게 한다. 배치는 grid 대신 flex 한 줄
     nowrap으로 고정해 항목이 절대 다음 줄로 내려가지 않게 한다. */
  var lastBarGeom = null;
  function barGeom(){
    var vv = window.visualViewport;
    var vw = (vv && vv.width) || window.innerWidth || document.documentElement.clientWidth || 0;
    var scale = (vv && vv.scale) || 1;
    var u = scale < 1 ? 1 / scale : 1;
    return { vw: vw, u: u, left: (vv && vv.offsetLeft) || 0 };
  }
  function applyParentBarStyles(){
    if(!parentBar) return;
    var b = parentBar;
    var g = barGeom(), u = g.u;
    var margin = 12 * u;
    var barW = g.vw ? Math.min(680 * u, g.vw - margin * 2) : 0;
    lastBarGeom = g.vw + '/' + u + '/' + g.left;
    setImp(b,'position','fixed');
    if(barW > 0){
      setImp(b,'width',barW + 'px');
      setImp(b,'left',(g.left + (g.vw - barW) / 2) + 'px');
      setImp(b,'right','auto');
    }else{
      setImp(b,'width','auto'); setImp(b,'left','12px'); setImp(b,'right','12px');
    }
    setImp(b,'bottom','calc(' + (18 * u) + 'px + max(env(safe-area-inset-bottom,0px),0px))');
    setImp(b,'background','#111'); setImp(b,'color','#fff');
    b.style.setProperty('-webkit-text-fill-color','#fff','important');
    setImp(b,'opacity','1');
    setImp(b,'border-radius','999px'); setImp(b,'padding',(5 * u) + 'px');
    setImp(b,'flex-direction','row'); setImp(b,'flex-wrap','nowrap');
    setImp(b,'height',(50 * u) + 'px'); setImp(b,'align-items','center');
    setImp(b,'overflow','hidden'); setImp(b,'white-space','nowrap');
    setImp(b,'text-align','center');
    var fontPx = (g.vw && g.vw / u <= 360 ? 10 : g.vw && g.vw / u <= 430 ? 11 : 12) * u;
    setImp(b,'font-size',fontPx + 'px');
    setImp(b,'font-weight','700'); setImp(b,'letter-spacing','-.04em');
    setImp(b,'font-family','Pretendard,-apple-system,BlinkMacSystemFont,"Malgun Gothic",sans-serif');
    setImp(b,'max-width','none'); setImp(b,'margin','0');
    setImp(b,'box-shadow','0 6px 14px rgba(23,19,33,.28)');
    setImp(b,'z-index','2147483647'); setImp(b,'box-sizing','border-box');
    parentLinks.forEach(function(a){
      setImp(a,'color','#fff'); setImp(a,'text-decoration','none');
      a.style.setProperty('-webkit-text-fill-color','#fff','important');
      setImp(a,'opacity','1'); setImp(a,'font-size',fontPx + 'px');
      setImp(a,'font-weight','700'); setImp(a,'letter-spacing','-.04em');
      setImp(a,'padding','0'); setImp(a,'margin','0'); setImp(a,'border-radius','999px');
      setImp(a,'display','flex'); setImp(a,'align-items','center');
      setImp(a,'justify-content','center'); setImp(a,'height',(40 * u) + 'px');
      setImp(a,'min-height',(40 * u) + 'px'); setImp(a,'min-width','0');
      setImp(a,'flex','1 1 0');
      setImp(a,'overflow','hidden'); setImp(a,'line-height','1');
      setImp(a,'position','relative'); setImp(a,'z-index','1');
      setImp(a,'white-space','nowrap'); setImp(a,'box-sizing','border-box');
      a.style.setProperty('-webkit-tap-highlight-color','transparent');
      if(a.hasAttribute('data-tk-top')){
        setImp(a,'background','rgba(255,255,255,.08)');
        setImp(a,'flex','0 0 ' + (38 * u) + 'px');
        setImp(a,'align-self','center'); setImp(a,'min-height',(38 * u) + 'px'); setImp(a,'height',(38 * u) + 'px');
        var arrow = a.querySelector('span');
        if(arrow){
          setImp(arrow,'color','#ff8fab'); setImp(arrow,'font-size',(16 * u) + 'px');
          arrow.style.setProperty('-webkit-text-fill-color','#ff8fab','important');
          setImp(arrow,'line-height','1'); setImp(arrow,'font-weight','800');
        }
      }
    });
    if(parentPill){
      var pill = parentPill;
      setImp(pill,'position','absolute'); setImp(pill,'top',(5 * u) + 'px'); setImp(pill,'left','0');
      setImp(pill,'height',(40 * u) + 'px'); setImp(pill,'border-radius','999px');
      setImp(pill,'background','linear-gradient(90deg,#ff7a59,#ff2e93)');
      setImp(pill,'z-index','0'); setImp(pill,'pointer-events','none');
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      pill.style.transition = reduce ? 'none' : 'transform .5s cubic-bezier(.65,0,.25,1.15)';
    }
    /* 표시/숨김/도킹은 updateParentBar가 다시 적용하게 캐시를 비운다 */
    lastBarShift = null; lastBarVis = null; lastBarDisplay = null;
  }
  function ensureParentBar(){
    if(parentBar && !document.contains(parentBar)){
      parentBar = null; parentPill = null; parentLinks = [];
      lastBarShift = null; lastBarVis = null; lastBarDisplay = null;
    }
    if(parentBar || !document.body) return;
    var existing = document.getElementById('tk-parent-bar');
    if(existing){
      parentBar = existing;
      parentPill = existing.querySelector('#tk-parent-pill');
      parentLinks = Array.prototype.slice.call(existing.querySelectorAll('a[data-tk-target]'));
      applyParentBarStyles();
      bindParentLinks();
      setParentActive(parentActive);
      return;
    }
    var nav = document.createElement('nav');
    nav.id = 'tk-parent-bar';
    nav.setAttribute('aria-label', 'TOKIYA 메뉴');
    var pill = document.createElement('span');
    pill.id = 'tk-parent-pill';
    pill.setAttribute('aria-hidden', 'true');
    nav.appendChild(pill);
    [['schedule','작업일정'],['notice','공지사항'],['quote','견적확인'],['inquiry','문의양식'],['portfolio','포트폴리오']].forEach(function(item){
      var a = document.createElement('a');
      a.href = '#';
      a.setAttribute('data-tk-target', item[0]);
      a.textContent = item[1];
      nav.appendChild(a);
    });
    var top = document.createElement('a');
    top.href = '#';
    top.setAttribute('data-tk-target', 'top');
    top.setAttribute('data-tk-top', '');
    top.setAttribute('aria-label', '맨 위로');
    var arrow = document.createElement('span');
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '↑';
    top.appendChild(arrow);
    nav.appendChild(top);
    document.body.appendChild(nav);
    parentBar = nav;
    parentPill = pill;
    parentLinks = Array.prototype.slice.call(nav.querySelectorAll('a[data-tk-target]'));
    applyParentBarStyles();
    bindParentLinks();
    parentPill.style.transition = 'none';
    setParentActive(parentActive);
    requestAnimationFrame(function(){ if(parentPill) applyParentBarStyles(); });
  }
  function bindParentLinks(){
    parentLinks.forEach(function(a){
      if(a.getAttribute('data-tk-bound')) return;
      a.setAttribute('data-tk-bound','1');
      a.addEventListener('click', function(e){
        e.preventDefault();
        var id = a.getAttribute('data-tk-target');
        if(id !== 'top') setParentActive(id);
        var f = frame();
        if(f && f.contentWindow) f.contentWindow.postMessage({type:'tokiya:goto', id:id}, ORIGIN);
        a.blur();
      });
    });
  }
  function setParentActive(id){
    parentActive = id;
    if(!parentBar || !parentPill) return;
    var link = null;
    parentLinks.forEach(function(a){ if(a.getAttribute('data-tk-target') === id) link = a; });
    if(!link) return;
    parentPill.style.width = link.offsetWidth + 'px';
    parentPill.style.transform = 'translate3d(' + link.offsetLeft + 'px,0,0)';
  }
  /* 고정 바의 표시/도킹만 스크롤 때 계산한다. 평소 스크롤에서는 값이
     바뀌지 않아 스타일을 건드리지 않으므로 합성 스레드 고정 그대로다.
     본문 끝에 닿으면 도킹 이동량만큼 위로 올려 문의 및 답변 영역과
     겹치지 않게 하고, 본문에 닿기 전에는 숨긴다. */
  function updateParentBar(){
    ensureParentBar();
    if(!parentBar) return;
    var g = barGeom();
    if(parentBar.style.position !== 'fixed' || lastBarGeom !== g.vw + '/' + g.u + '/' + g.left) applyParentBarStyles();
    var display = isMobileBar() ? 'flex' : 'none';
    if(display !== lastBarDisplay){ lastBarDisplay = display; parentBar.style.setProperty('display', display, 'important'); if(display === 'flex') setParentActive(parentActive); }
    if(display === 'none') return;
    if(frameDocTop === null) refreshFrameCache();
    var vv = window.visualViewport;
    var vh = (vv && vv.height) || window.innerHeight || document.documentElement.clientHeight;
    var scrollY = window.scrollY || window.pageYOffset || 0;
    var viewTop = scrollY - frameDocTop + (vv ? vv.offsetTop : 0);
    var vis = (modalOpen || viewTop + vh < 88) ? 'hidden' : 'visible';
    var frameBottomDoc = frameDocTop + frameHeightCache;
    var shift = Math.min(0, Math.round(frameBottomDoc - scrollY - vh));
    if(vis !== lastBarVis){ lastBarVis = vis; parentBar.style.setProperty('visibility', vis, 'important'); }
    if(shift !== lastBarShift){
      lastBarShift = shift;
      parentBar.style.transform = shift ? 'translate3d(0,' + shift + 'px,0)' : '';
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
    requestAnimationFrame(function(){ ticking = false; grantAutoplay(); refreshFrameCache(); updateParentBar(); sendViewport(); setParentActive(parentActive); });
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
    }else if(d.type === 'tokiya:nav'){
      if(d.id) setParentActive(d.id);
    }else if(d.type === 'tokiya:modal'){
      modalOpen = !!d.open;
      updateParentBar();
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
  function onParentScroll(){ updateParentBar(); sendViewport(); }
  window.addEventListener('scroll', onParentScroll, {passive:true});
  if(window.visualViewport){
    window.visualViewport.addEventListener('resize', schedule);
    window.visualViewport.addEventListener('scroll', onParentScroll, {passive:true});
  }
  /* iframe 위쪽 아트머그 콘텐츠 높이가 바뀌면 캐시한 문서 위치가 어긋나므로
     스크롤과 무관하게 주기적으로만 다시 재고, 바뀐 경우에만 전송한다 */
  setInterval(function(){
    var before = frameDocTop;
    refreshFrameCache();
    updateParentBar();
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
        if(el.id !== 'tokiya-frame' && el.id !== 'tk-parent-bar') el.style.setProperty('display','none','important');
      });
      var links = document.querySelectorAll('a[href="#schedule"]');
      Array.prototype.forEach.call(links, function(a){
        if((a.textContent || '').trim() !== '작업일정') return;
        var box = a.parentElement;
        if(box && box.id !== 'tk-parent-bar' && /공지사항/.test(box.textContent || '') && /포트폴리오/.test(box.textContent || '')){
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
