/* TOKIYA 공식 홈페이지(크리에이터링크) Contact 연동 스크립트.
   아트머그 연동(artmug-parent.js)과 같은 방식이다: 하단바를 부모
   문서에 position:fixed로 직접 붙이고, iframe 높이 자동 조절과
   부모 화면 위치(tokiya:viewport) 전달, 앵커 스크롤, 모달 스크롤
   잠금을 한다. 본문(iframe) 안 바는 parentBar 신호를 받으면 숨는다.
   크리에이터링크 Contact HTML 블록에 iframe과 함께 이 스크립트를
   넣어야 동작한다. 스크립트가 막힌 환경에서는 본문 쪽 폴백
   (IntersectionObserver 환산 + 입력 추정)이 하단바를 배치한다. */
(function(){
  'use strict';
  var ORIGIN = 'https://namabirukudasai.github.io';
  function frame(){
    return document.getElementById('tokiya-frame') ||
      document.querySelector('iframe[src*="contact=email"]') ||
      document.querySelector('iframe[src*="tokiya-artmug"]');
  }

  /* ---------- 하단바 (부모 문서 fixed) ---------- */
  var NAV = [
    ['schedule','작업일정'],['notice','공지사항'],['quote','견적확인'],
    ['inquiry','문의양식'],['portfolio','포트폴리오']
  ];
  var bar = null, pill = null, barLinks = {}, activeId = 'schedule', modalOpen = false;
  function buildBar(){
    if(bar || !document.body) return;
    bar = document.createElement('nav');
    bar.setAttribute('aria-label','TOKIYA 메뉴');
    bar.style.cssText = 'position:fixed;left:18px;right:18px;' +
      'bottom:calc(18px + max(env(safe-area-inset-bottom,0px),0px));' +
      'max-width:680px;margin:0 auto;background:#111;color:#fff;' +
      'border-radius:999px;padding:6px;display:grid;' +
      'grid-template-columns:repeat(5,minmax(0,1fr)) clamp(38px,11vw,44px);' +
      'grid-template-rows:40px;align-items:center;overflow:hidden;' +
      'white-space:nowrap;text-align:center;' +
      'font-family:Pretendard,-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;' +
      'font-size:clamp(9px,2.6vw,12px);font-weight:700;letter-spacing:-.04em;' +
      'box-shadow:0 6px 14px rgba(23,19,33,.28);z-index:9999';
    pill = document.createElement('span');
    pill.setAttribute('aria-hidden','true');
    pill.style.cssText = 'position:absolute;top:6px;left:0;height:calc(100% - 12px);' +
      'border-radius:999px;background:linear-gradient(90deg,#ff7a59,#ff2e93);' +
      'z-index:0;pointer-events:none;will-change:transform;' +
      'transition:transform .5s cubic-bezier(.65,0,.25,1.15)';
    bar.appendChild(pill);
    NAV.forEach(function(item){
      var a = document.createElement('a');
      a.href = '#';
      a.textContent = item[1];
      a.style.cssText = 'color:#fff;text-decoration:none;padding:0 2px;' +
        'border-radius:999px;display:flex;align-items:center;justify-content:center;' +
        'height:40px;min-height:40px;min-width:0;overflow:hidden;line-height:1;' +
        'position:relative;z-index:1;white-space:nowrap';
      a.addEventListener('click', function(e){
        e.preventDefault();
        if(a.blur) a.blur();
        goto(item[0]);
      });
      barLinks[item[0]] = a;
      bar.appendChild(a);
    });
    var top = document.createElement('a');
    top.href = '#';
    top.setAttribute('aria-label','맨 위로');
    top.innerHTML = '<span style="color:#ff8fab;font-size:16px;line-height:1;font-weight:800">\u2191</span>';
    top.style.cssText = 'color:#fff;text-decoration:none;border-radius:999px;' +
      'display:flex;align-items:center;justify-content:center;min-height:38px;height:38px;' +
      'position:relative;z-index:1;background:rgba(255,255,255,.08);align-self:center';
    top.addEventListener('click', function(e){
      e.preventDefault();
      if(top.blur) top.blur();
      goto('top');
    });
    bar.appendChild(top);
    document.body.appendChild(bar);
    movePill(activeId, true);
  }
  function movePill(id, instant){
    if(!bar || !pill || !barLinks[id]) return;
    activeId = id;
    var a = barLinks[id];
    if(instant) pill.style.transition = 'none';
    pill.style.width = a.offsetWidth + 'px';
    pill.style.transform = 'translate3d(' + a.offsetLeft + 'px,0,0)';
    if(instant){
      /* 강제 리플로우 후 전환 복원 */
      void pill.offsetWidth;
      pill.style.transition = 'transform .5s cubic-bezier(.65,0,.25,1.15)';
    }
  }
  function goto(id){
    var f = frame();
    if(id !== 'top') movePill(id);
    if(f && f.contentWindow){
      f.contentWindow.postMessage({type:'tokiya:goto', id:id}, ORIGIN);
    }
  }
  function updateBarVisibility(){
    if(!bar) return;
    var f = frame();
    var show = false;
    if(f && !modalOpen){
      var r = f.getBoundingClientRect();
      show = r.bottom > 80 && r.top < (window.innerHeight || 0) - 40;
    }
    bar.style.display = show ? 'grid' : 'none';
    if(show) movePill(activeId, true);
  }

  /* ---------- iframe 높이/화면 위치 연동 ---------- */
  var frameDocTop = null, frameHeightCache = 0;
  var lastTop = null, lastHeight = null, lastLayout = null, lastFrame = null;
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
    var layoutHeight = window.innerHeight || document.documentElement.clientHeight || height;
    var frameHeight = frameHeightCache;
    if(top === lastTop && height === lastHeight && layoutHeight === lastLayout && frameHeight === lastFrame) return;
    lastTop = top; lastHeight = height; lastLayout = layoutHeight; lastFrame = frameHeight;
    f.contentWindow.postMessage({
      type:'tokiya:viewport', top:top, height:height,
      layoutHeight:layoutHeight, frameHeight:frameHeight, parentBar:true
    }, ORIGIN);
  }
  var ticking = false;
  function onScroll(){
    if(ticking) return;
    ticking = true;
    requestAnimationFrame(function(){
      ticking = false;
      sendViewport();
      updateBarVisibility();
    });
  }
  function grantAutoplay(){
    var f = frame();
    if(!f) return;
    var allow = f.getAttribute('allow') || '';
    if(/(^|;)\s*autoplay\b/.test(allow) && f.hasAttribute('allowfullscreen')) return;
    var want = ['autoplay','encrypted-media','picture-in-picture','fullscreen *'];
    var have = allow.split(';').map(function(s){ return s.trim(); }).filter(Boolean);
    want.forEach(function(w){ if(have.indexOf(w) < 0) have.push(w); });
    f.setAttribute('allow', have.join('; '));
    f.setAttribute('allowfullscreen','');
  }
  var prevOverflow = null;
  window.addEventListener('message', function(e){
    if(e.origin !== ORIGIN) return;
    var d = e.data || {};
    var f = frame();
    if(d.type === 'tokiya:height' && f && +d.height > 0){
      f.style.height = Math.ceil(+d.height) + 'px';
      refreshFrameCache();
      lastFrame = null;
      sendViewport();
      updateBarVisibility();
    }else if(d.type === 'tokiya:scrollTo' && f){
      /* iframe 위치 캐시가 낡으면 목적지가 어긋나므로 매번 다시 잰다 */
      refreshFrameCache();
      var y = frameDocTop + (+d.top || 0);
      /* 부드러운 스크롤은 긴 거리에서 중간에 끊겨 목적지에 닿지
         못하는 경우가 확인돼 즉시 이동으로 바꾼다. 이동 후 실제
         위치가 목적지와 멀면 다시 즉시 이동한다. */
      var jumpTo = function(){
        try{ window.scrollTo({top:y, behavior:'instant'}); }
        catch(err){ window.scrollTo(0, y); }
      };
      jumpTo();
      [300, 800, 1500].forEach(function(ms){
        setTimeout(function(){
          if(Math.abs((window.scrollY || window.pageYOffset || 0) - y) > 160) jumpTo();
        }, ms);
      });
    }else if(d.type === 'tokiya:nav' && d.id){
      movePill(d.id);
    }else if(d.type === 'tokiya:modal'){
      modalOpen = !!d.open;
      if(modalOpen){
        if(prevOverflow === null) prevOverflow = document.documentElement.style.overflow;
        document.documentElement.style.overflow = 'hidden';
      }else if(prevOverflow !== null){
        document.documentElement.style.overflow = prevOverflow;
        prevOverflow = null;
      }
      updateBarVisibility();
    }else if(d.type === 'tokiya:ready'){
      refreshFrameCache();
      lastTop = null;
      sendViewport();
      updateBarVisibility();
    }
  });
  window.addEventListener('scroll', onScroll, {passive:true});
  window.addEventListener('resize', function(){
    refreshFrameCache();
    lastTop = null;
    onScroll();
    if(bar) movePill(activeId, true);
  });
  if(window.visualViewport){
    window.visualViewport.addEventListener('scroll', onScroll, {passive:true});
    window.visualViewport.addEventListener('resize', onScroll);
  }
  function init(){
    grantAutoplay();
    buildBar();
    refreshFrameCache();
    sendViewport();
    updateBarVisibility();
  }
  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', init);
  }else{
    init();
  }
  window.addEventListener('load', function(){
    init();
    [500, 1500, 3000].forEach(function(ms){
      setTimeout(function(){
        refreshFrameCache();
        lastTop = null;
        sendViewport();
        updateBarVisibility();
      }, ms);
    });
  });
  /* 크리에이터링크가 늦게 iframe을 렌더링하는 경우 대비 */
  var tries = 0;
  var finder = setInterval(function(){
    tries++;
    if(frame()){
      clearInterval(finder);
      init();
    }else if(tries > 50){
      clearInterval(finder);
    }
  }, 200);
})();
