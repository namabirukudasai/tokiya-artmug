/* TOKIYA 아트머그 연동 스크립트 (테마 없음).
   아트머그 페이지 자체(상단바/프로필/상세·가격/문의·후기 등)는 건드리지 않고
   원래 아트머그 모습 그대로 둔다. 이 파일은 상세페이지 본문(iframe) 연동만 한다:
   높이 자동 조절, 부모 화면 위치 전달, 앵커 스크롤, 모달 스크롤 잠금,
   본문 표시 보장, 휴대폰 PC 경로 -> 모바일 페이지 이동.
   하단바는 손수 코드 올리던 시절처럼 아트머그 문서에 position:fixed로
   직접 붙인다. PC·모바일 구분 없이 같은 바 하나만 쓴다. */

/* TOKIYA iframe 연동: 높이 자동 조절, 부모 화면 위치 전달, 앵커 스크롤, 모달 스크롤 잠금.
   하단바는 아래에서 아트머그 문서에 fixed로 직접 붙인다(옛 직접 코드 방식). */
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
    if(/(^|;)\s*autoplay\b/.test(allow) && /(^|;)\s*fullscreen\s*\*/.test(allow) && f.hasAttribute('allowfullscreen')) return;
    var want=['autoplay','encrypted-media','picture-in-picture','fullscreen *'];
    var have=allow.split(';').map(function(s){return s.trim();}).filter(Boolean);
    have=have.filter(function(h){ return h!=='fullscreen'; });
    want.forEach(function(w){ if(have.indexOf(w)<0) have.push(w); });
    f.setAttribute('allow', have.join('; '));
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


  /* 하단바: 아트머그에 손수 코드 올리던 시절(TOKIYA_아트머그_본문코드.html)의
     .bottom-bar 코드를 그대로 가져왔다. position:fixed로 아트머그 문서에
     직접 붙으므로 스크롤을 따라다니는 계산이 없고, PC·모바일 모두 같은
     바 하나만 보인다. 본문(iframe) 안 바는 임베드 모드에서 숨긴다.
     메일 버전 홈페이지 임베드는 이 스크립트를 쓰지 않아 본문 바를 쓴다.
     아트머그 모바일에서는 스크립트로 만든 <style>이 적용되지 않아
     같은 값을 인라인 스타일로 붙인다. */
  var parentBar = null, parentTable = null, parentLinks = [], parentActive = 'schedule';
  function setImp(el, prop, val){ el.style.setProperty(prop, val, 'important'); }
  /* grid/flex/float 인라인이 실환경에서 무시돼 항목이 붙고 줄이 밀렸다.
     table/tr/td + 퍼센트 너비 속성으로 한 줄 균등 배치를 구조 자체로 강제한다.
     너비는 속성(width="18%")과 인라인 스타일을 함께 지정해 한쪽이 무시돼도 유지된다. */
  function applyParentBarStyles(){
    if(!parentBar) return;
    var b = parentBar;
    setImp(b,'position','fixed');
    setImp(b,'left','18px'); setImp(b,'right','18px');
    setImp(b,'bottom','calc(18px + max(env(safe-area-inset-bottom,0px),0px))');
    setImp(b,'background','#111'); setImp(b,'background-color','#111');
    setImp(b,'color','#fff');
    b.style.setProperty('-webkit-text-fill-color','#fff','important');
    setImp(b,'border-radius','999px'); setImp(b,'padding','6px');
    setImp(b,'display','block'); setImp(b,'overflow','hidden');
    setImp(b,'white-space','nowrap'); setImp(b,'text-align','center');
    setImp(b,'max-width','680px');
    setImp(b,'margin-top','0'); setImp(b,'margin-bottom','0');
    setImp(b,'margin-left','auto'); setImp(b,'margin-right','auto');
    setImp(b,'box-shadow','0 6px 14px rgba(23,19,33,.28)');
    setImp(b,'z-index','2147483647'); setImp(b,'box-sizing','border-box');
    if(parentTable){
      var t = parentTable;
      t.setAttribute('width','100%');
      t.setAttribute('cellspacing','0'); t.setAttribute('cellpadding','0');
      t.setAttribute('border','0');
      setImp(t,'width','100%'); setImp(t,'table-layout','fixed');
      setImp(t,'border-collapse','collapse'); setImp(t,'border-spacing','0');
      setImp(t,'margin','0'); setImp(t,'padding','0'); setImp(t,'border','0');
      setImp(t,'background','transparent'); setImp(t,'color','#fff');
    }
    parentLinks.forEach(function(a){
      var td = a.parentElement;
      var isTop = a.hasAttribute('data-tk-top');
      var pct = isTop ? '10%' : '18%';
      if(td){
        td.setAttribute('width', pct);
        td.setAttribute('align','center'); td.setAttribute('valign','middle');
        setImp(td,'width',pct); setImp(td,'padding','0'); setImp(td,'margin','0');
        setImp(td,'border','0'); setImp(td,'background','transparent');
        setImp(td,'text-align','center'); setImp(td,'vertical-align','middle');
        setImp(td,'color','#fff'); setImp(td,'box-sizing','border-box');
        td.style.setProperty('-webkit-text-fill-color','#fff','important');
      }
      setImp(a,'display','block'); setImp(a,'width','100%');
      setImp(a,'float','none'); setImp(a,'position','static');
      setImp(a,'color','#fff'); setImp(a,'text-decoration','none');
      a.style.setProperty('-webkit-text-fill-color','#fff','important');
      setImp(a,'opacity','1');
      setImp(a,'padding','0'); setImp(a,'margin','0');
      setImp(a,'border-radius','999px'); setImp(a,'text-align','center');
      setImp(a,'height','40px'); setImp(a,'min-height','40px');
      setImp(a,'line-height','40px'); setImp(a,'white-space','nowrap');
      setImp(a,'overflow','hidden'); setImp(a,'box-sizing','border-box');
      setImp(a,'font-size','12px'); setImp(a,'font-weight','700');
      setImp(a,'letter-spacing','-.05em');
      setImp(a,'font-family','Pretendard,-apple-system,BlinkMacSystemFont,"Malgun Gothic",sans-serif');
      a.style.setProperty('-webkit-tap-highlight-color','transparent');
      if(isTop){
        setImp(a,'background','rgba(255,255,255,.08)');
        var arrow = a.querySelector('span');
        if(arrow){
          setImp(arrow,'color','#ff8fab'); setImp(arrow,'font-size','16px');
          arrow.style.setProperty('-webkit-text-fill-color','#ff8fab','important');
          setImp(arrow,'line-height','40px'); setImp(arrow,'font-weight','800');
        }
      }else if(a.getAttribute('data-tk-target') === parentActive){
        setImp(a,'background','linear-gradient(90deg,#ff7a59,#ff2e93)');
        setImp(a,'background-color','#ff2e93');
      }else{
        setImp(a,'background','transparent');
        setImp(a,'background-color','transparent');
      }
    });
  }
  function ensureParentBar(){
    if(parentBar && !document.contains(parentBar)){
      parentBar = null; parentTable = null; parentLinks = [];
    }
    if(parentBar || !document.body) return;
    var existing = document.getElementById('tk-parent-bar');
    if(existing && existing.querySelector('table')){
      parentBar = existing;
      parentTable = existing.querySelector('table');
      parentLinks = Array.prototype.slice.call(existing.querySelectorAll('a[data-tk-target]'));
      applyParentBarStyles();
      bindParentLinks();
      return;
    }
    if(existing && existing.parentNode) existing.parentNode.removeChild(existing);
    var nav = document.createElement('nav');
    nav.id = 'tk-parent-bar';
    nav.setAttribute('aria-label', 'TOKIYA 메뉴');
    var table = document.createElement('table');
    table.setAttribute('width','100%');
    table.setAttribute('cellspacing','0'); table.setAttribute('cellpadding','0');
    table.setAttribute('border','0'); table.setAttribute('role','presentation');
    var tbody = document.createElement('tbody');
    var tr = document.createElement('tr');
    [['schedule','작업일정'],['notice','공지사항'],['quote','견적확인'],['inquiry','문의양식'],['portfolio','포트폴리오']].forEach(function(item){
      var td = document.createElement('td');
      td.setAttribute('width','18%'); td.setAttribute('align','center');
      var a = document.createElement('a');
      a.href = '#';
      a.setAttribute('data-tk-target', item[0]);
      a.textContent = item[1];
      td.appendChild(a); tr.appendChild(td);
    });
    var topTd = document.createElement('td');
    topTd.setAttribute('width','10%'); topTd.setAttribute('align','center');
    var top = document.createElement('a');
    top.href = '#';
    top.setAttribute('data-tk-target', 'top');
    top.setAttribute('data-tk-top', '');
    top.setAttribute('aria-label', '맨 위로');
    var arrow = document.createElement('span');
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '↑';
    top.appendChild(arrow);
    topTd.appendChild(top); tr.appendChild(topTd);
    tbody.appendChild(tr); table.appendChild(tbody); nav.appendChild(table);
    document.body.appendChild(nav);
    parentBar = nav;
    parentTable = table;
    parentLinks = Array.prototype.slice.call(nav.querySelectorAll('a[data-tk-target]'));
    applyParentBarStyles();
    bindParentLinks();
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
    applyParentBarStyles();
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
    requestAnimationFrame(function(){ ticking = false; grantAutoplay(); refreshFrameCache(); ensureParentBar(); sendViewport(); setParentActive(parentActive); });
  }

  /* 전체화면 오버레이: 본문 iframe 안 요소 전체화면이 부모 페이지 권한
     정책에 막히면 자식이 여기로 요청한다. 아트머그 문서에서 직접 열어
     실제 전체화면을 시도하고, 거부돼도 화면 전체를 덮는 오버레이로
     보여 새 탭으로 빠지지 않게 한다. */
  var fsOverlay=null, fsOverlayTime=0, fsWasFullscreen=false;
  /* 스크립트가 두 번 실행되거나 요청 메시지가 중복 도착하면 오버레이가
     겹쳐 생길 수 있다. 참조 하나만 지우면 아래 오버레이가 남아 X를
     두 번 눌러야 했다. 열 때와 닫을 때 DOM에 있는 오버레이를 전부 지운다. */
  function removeAllFsOverlays(){
    var list=document.querySelectorAll('#tk-fs-overlay');
    Array.prototype.forEach.call(list,function(el){
      if(el.parentNode) el.parentNode.removeChild(el);
    });
    fsOverlay=null;
  }
  function closeFsOverlay(){
    if(!fsOverlay&&!document.getElementById('tk-fs-overlay')) return;
    removeAllFsOverlays();
    document.documentElement.style.overflow='';
    if(document.fullscreenElement||document.webkitFullscreenElement){
      if(document.exitFullscreen) document.exitFullscreen();
      else if(document.webkitExitFullscreen) document.webkitExitFullscreen();
    }
    var f=frame();
    if(f&&f.contentWindow) f.contentWindow.postMessage(
      {type:'tokiya:fullscreen-closed',time:fsOverlayTime}, ORIGIN);
  }
  function openFsOverlay(id,start,muted){
    closeFsOverlaySilent();
    fsOverlayTime=start||0; fsWasFullscreen=false;
    var ov=document.createElement('div');
    ov.id='tk-fs-overlay';
    ov.setAttribute('style','position:fixed!important;inset:0!important;'
      +'width:100%!important;height:100%!important;background:#000!important;'
      +'z-index:2147483647!important;margin:0!important;padding:0!important;');
    var vf=document.createElement('iframe');
    vf.src='https://www.youtube.com/embed/'+id+'?autoplay=1&rel=0&playsinline=1'
      +'&enablejsapi=1&controls=1&start='+Math.max(0,Math.floor(start||0))
      +(muted?'&mute=1':'');
    vf.setAttribute('allow','autoplay; encrypted-media; picture-in-picture; fullscreen *');
    vf.setAttribute('allowfullscreen','');
    vf.setAttribute('style','position:absolute!important;inset:0!important;'
      +'width:100%!important;height:100%!important;border:0!important;');
    var close=document.createElement('button');
    close.type='button';
    close.textContent='\u2715';
    close.setAttribute('aria-label','전체화면 종료');
    close.setAttribute('style','position:absolute!important;top:14px!important;'
      +'right:14px!important;width:44px!important;height:44px!important;'
      +'border:0!important;border-radius:999px!important;cursor:pointer!important;'
      +'background:rgba(17,17,17,.72)!important;color:#fff!important;'
      +'font-size:18px!important;line-height:44px!important;text-align:center!important;'
      +'z-index:2!important;padding:0!important;');
    close.addEventListener('click',closeFsOverlay);
    ov.appendChild(vf); ov.appendChild(close);
    document.body.appendChild(ov);
    fsOverlay=ov;
    document.documentElement.style.overflow='hidden';
    vf.addEventListener('load',function(){
      try{ vf.contentWindow.postMessage(JSON.stringify({event:'listening',id:id}),'https://www.youtube.com'); }catch(e){}
    });
    var f=frame();
    if(f&&f.contentWindow) f.contentWindow.postMessage({type:'tokiya:fullscreen-open'}, ORIGIN);
    try{
      var pr=ov.requestFullscreen?ov.requestFullscreen():null;
      if(pr&&pr.catch) pr.catch(function(){ /* 오버레이 자체가 화면 전체를 덮는다 */ });
    }catch(e){}
  }
  function closeFsOverlaySilent(){
    removeAllFsOverlays();
  }
  document.addEventListener('fullscreenchange',function(){
    if(!fsOverlay) return;
    if(document.fullscreenElement===fsOverlay) fsWasFullscreen=true;
    else if(fsWasFullscreen&&!document.fullscreenElement) closeFsOverlay();
  });
  document.addEventListener('keydown',function(e){
    if(fsOverlay&&e.key==='Escape') closeFsOverlay();
  });
  window.addEventListener('message',function(e){
    if(e.origin!=='https://www.youtube.com'||!fsOverlay) return;
    var d=e.data;
    try{ if(typeof d==='string') d=JSON.parse(d); }catch(err){ return; }
    if(d&&d.info&&typeof d.info.currentTime==='number') fsOverlayTime=d.info.currentTime;
  });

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
      ensureParentBar();
      if(parentBar) parentBar.style.setProperty('visibility', d.open ? 'hidden' : 'visible', 'important');
      if(d.open) alignFrameBottom(f);
      document.documentElement.style.overflow = d.open ? 'hidden' : '';
      if(!d.open && savedScrollY !== null){
        scrollInstant(savedScrollY);
        savedScrollY = null;
      }
      schedule();
      /* 모달이 열리며 모바일 툴바가 접히면 보이는 높이가 바뀌므로 다시 보낸다 */
      if(d.open){ setTimeout(schedule, 120); setTimeout(schedule, 400); }
    }else if(d.type === 'tokiya:fullscreen'){
      if(/^[A-Za-z0-9_-]{6,20}$/.test(d.id||''))
        openFsOverlay(d.id, +d.start||0, d.muted?1:0);
    }else if(d.type === 'tokiya:open-qna'){
      openQna();
    }else if(d.type === 'tokiya:ready'){
      var fb = document.getElementById('tokiya-fallback');
      if(fb) fb.style.display = 'none';
      lastTop = null; lastHeight = null; lastLayout = null; lastFrame = null;
      schedule();
    }
  });
  /* 스크롤은 rAF를 거치지 않고 즉시 보낸다. 부모 rAF + 자식 rAF로 두 프레임
     늦던 하단바 배치를 한 프레임으로 줄인다 (자식이 프레임당 1회로 합친다). */
  function onParentScroll(){ sendViewport(); }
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
    ensureParentBar();
    if(before !== frameDocTop) sendViewport();
  }, 2000);
  window.addEventListener('resize', function(){ applyParentBarStyles(); schedule(); });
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
      ((navigator.maxTouchPoints || 0) > 0 && Math.min(screen.width || 9999, screen.height || 9999) < 600);
    if(!isPhone) return;
    var key = 'tk-m-redirect:' + path + location.search;
    try{
      if(sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, '1');
    }catch(e){}
    location.replace('/m' + path + location.search + location.hash);
  }catch(e){}
})();
