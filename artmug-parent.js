/* TOKIYA 아트머그 페이지 전체 테마: 실제 아트머그 DOM id 기준.
   본문(#tokiya-page) 내부와 푸터는 건드리지 않고,
   레이아웃(위치·크기)은 바꾸지 않는다. */
(function(){
  'use strict';
  var CSS=[
    ":root{--tk-grad:linear-gradient(90deg,#ff7a59,#ff2e93);--tk-dark:#14101f;--tk-ink:#171321;--tk-pink:#ff2e93}",
    "html{background:#f3efff !important}",
    "body{background:radial-gradient(900px 500px at -10% 0%,rgba(212,222,236,.85),transparent 60%),radial-gradient(900px 500px at 110% 8%,rgba(255,184,209,.55),transparent 60%),linear-gradient(180deg,#fdfbff 0%,#f3efff 45%,#fdfbff 100%) !important;color:#171321 !important}",
    "#wrapBody{background:transparent !important;font-family:\"Pretendard Variable\",Pretendard,-apple-system,\"Apple SD Gothic Neo\",\"Noto Sans KR\",sans-serif !important;letter-spacing:-.02em}",
    "#topUtil{background:linear-gradient(90deg,#14101f 0%,#241432 70%,#3a1030 100%) !important;border-bottom:3px solid #ff2e93 !important;box-shadow:0 10px 30px rgba(20,16,31,.28) !important;color:#fff !important}",
    "#topUtil .menuTop,#topUtil a{color:#fff !important}",
    "#topUtil .menuTop:hover,#topUtil a:hover{color:#ffb8d1 !important}",
    "#logo,#logo a{background:transparent !important}",
    "#logo img{filter:brightness(0) invert(1) !important}",
    "#topUtil .menuTop:hover{background:transparent !important;color:#ffb8d1 !important}",
    "#topbtn1,#topbtn2{display:inline-block !important;box-sizing:border-box !important;height:40px !important;line-height:36px !important;padding:0 20px !important;margin-top:14px !important;vertical-align:top !important;text-align:center !important}",
    "#topbtn1{background:var(--tk-grad) !important;color:#fff !important;border:2px solid #171321 !important;border-radius:999px !important;box-shadow:3px 3px 0 rgba(255,46,147,.9) !important;font-weight:800 !important}",
    "#topbtn2{background:transparent !important;color:#fff !important;border:2px solid rgba(255,255,255,.75) !important;border-radius:999px !important;font-weight:700 !important}",
    "#topbtn1 p,#topbtn2 p{margin:0 !important;padding:0 !important;line-height:36px !important;color:#fff !important}",
    "#topUtil .cnt_bbs{background:var(--tk-grad) !important;color:#fff !important;border-radius:999px !important;font-weight:800 !important}",
    "#topUtil .menuTop_s{background:#fff !important;border:2px solid #171321 !important;border-radius:14px !important;box-shadow:5px 5px 0 rgba(255,46,147,.85) !important}",
    "#topUtil .menuTop_s ul{background:#fff !important}",
    "#topUtil .menuTop_s a,#topUtil .menuTop_s p{color:#171321 !important;background:transparent !important}",
    "#topUtil .menuTop_s a:hover,#topUtil .menuTop_s a:hover p{color:#ff2e93 !important}",
    "#topUtil .menuTop_s ul:hover{background:#fff0f4 !important}",
    ".subContent,#detailViews,#cont_qna,#cont_after{font-family:\"Pretendard Variable\",Pretendard,-apple-system,\"Apple SD Gothic Neo\",\"Noto Sans KR\",sans-serif !important;color:#171321 !important}",
    "#goods_head .making{color:#ff2e93 !important;font-weight:800 !important}",
    "#goods_head .goods_num{color:#8a7f92 !important}",
    "#goods_head .goods_title{color:#171321 !important;font-weight:800 !important;letter-spacing:-.03em !important}",
    "#goods_head .goods_title a{color:#171321 !important}",
    "#goods_head .goods_title span{color:#ff2e93 !important}",
    "#big_img img{border:2px solid #171321 !important;border-radius:18px !important;box-shadow:6px 6px 0 rgba(255,122,89,.85) !important}",
    "#profile,#goodsInfo,#goodsOrder{background:#fff !important;border:2px solid #171321 !important;border-radius:18px !important;box-shadow:6px 6px 0 rgba(255,46,147,.85),14px 14px 28px rgba(23,19,33,.10) !important;color:#171321 !important}",
    "#profile .round_face{border:2px solid #171321 !important;box-shadow:4px 4px 0 rgba(255,122,89,.9) !important}",
    "#profile .nic_name,#profile .nic_name a{color:#171321 !important;font-weight:800 !important}",
    "#profile .brief{color:#5b5266 !important}",
    "#receive_Y{background:var(--tk-grad) !important;color:#fff !important;border:2px solid #171321 !important;border-radius:999px !important;font-weight:800 !important;box-shadow:3px 3px 0 rgba(23,19,33,.9) !important}",
    "#profile .after{color:#5b5266 !important}",
    "#profile .contact{background:#fff0f4 !important;border:1.5px solid rgba(255,46,147,.55) !important;border-radius:14px !important;color:#5b5266 !important;box-sizing:border-box !important;margin-top:16px !important;padding:18px 16px 16px !important}",
    "#profile .contact>ul:first-child{margin-top:0 !important;color:#ff2e93 !important}",
    "#profile .contact a{color:#5b5266 !important}",
    "#profile{box-sizing:border-box !important;padding:30px 24px 24px !important}",
    "#profile .face{margin:0 auto !important;padding:0 !important;text-align:center !important}",
    "#profile .round_face{margin:0 auto !important}",
    "#profile .nic_name{margin:18px 0 0 !important;padding:0 !important;text-align:center !important;line-height:1.3 !important}",
    "#profile .brief{margin:10px 0 0 !important;padding:0 !important;text-align:center !important;line-height:1.55 !important}",
    "#profile center{margin:18px 0 0 !important;padding:0 !important}",
    "#receive_Y{display:inline-block !important;margin:0 !important;padding:7px 24px !important;line-height:1.3 !important}",
    "#profile .after{margin:18px 0 0 !important;padding:0 !important;text-align:center !important;line-height:1.6 !important}",
    "#profile .after>div{margin:0 auto 10px !important}",
    "#profile .after>div:last-child{margin-bottom:0 !important}",
    "#profile .contact{margin:18px 0 0 !important}",
    "#goodsInfo .head,#goodsOrder .head{background:#14101f !important;color:#fff !important;border-radius:14px !important;font-weight:800 !important}",
    "#goodsInfo .left_right_dl{border-bottom:1px dotted #e3d5ee !important}",
    "#goodsInfo dl{color:#5b5266 !important}",
    "#goodsInfo .left_right_dl dl:last-child{color:#171321 !important;font-weight:700 !important}",
    "#goodsOrder .goodsTitle_op{color:#171321 !important;font-weight:800 !important}",
    "#goodsOrder .opBox{background:#fff !important;border:1.5px solid #e3d5ee !important;border-radius:12px !important;color:#171321 !important}",
    "#goodsOrder input,#goodsOrder select{background:#fff !important;border:1.5px solid #e3d5ee !important;border-radius:12px !important;color:#171321 !important}",
    "#goodsOrder input:focus,#goodsOrder select:focus{border-color:#ff2e93 !important;box-shadow:0 0 0 3px rgba(255,46,147,.18) !important;outline:none !important}",
    "#goodsOrder .addBtn{background:var(--tk-grad) !important;color:#fff !important;border:2px solid #171321 !important;border-radius:999px !important;font-weight:800 !important;box-shadow:3px 3px 0 rgba(23,19,33,.9) !important}",
    "#goodsOrder .orderline{border-top:2px dotted rgba(255,46,147,.55) !important;background:transparent !important}",
    "#payment .totalTitle{color:#171321 !important;font-weight:800 !important}",
    "#payment .totalPrice,#payment .totalPrice font{background:var(--tk-grad) !important;-webkit-background-clip:text !important;background-clip:text !important;color:transparent !important;font-weight:800 !important}",
    "#payment .btn_qna{background:#fff !important;color:#171321 !important;border:2px solid #171321 !important;border-radius:999px !important;font-weight:800 !important;box-shadow:3px 3px 0 rgba(23,19,33,.9) !important}",
    "#payment .btn_qna font{color:#ff2e93 !important}",
    "#payment .btn_order{background:var(--tk-grad) !important;color:#fff !important;border:2px solid #171321 !important;border-radius:999px !important;font-weight:800 !important;box-shadow:3px 3px 0 rgba(23,19,33,.9) !important}",
    "#detailViews .btn_open_btn{background:var(--tk-grad) !important;color:#fff !important;border:2px solid #171321 !important;border-radius:999px !important;font-weight:800 !important;box-shadow:3px 3px 0 rgba(23,19,33,.9) !important}",
    "#detailViews>ul.tcenter{background:transparent !important;border:none !important;border-radius:0 !important;box-shadow:none !important;color:#c2185b !important;font-weight:700 !important}",
    "#detailViews>ul.tcenter a{color:#c2185b !important}",
    "#detailViews>ul.caution{background:transparent !important;border:none !important;border-radius:0 !important;box-shadow:none !important}",
    "#detailViews>ul.caution{color:#171321 !important}",
    "#detailViews>ul.caution a{color:#171321 !important}",
    "#detailViews>ul.caution.orange,#detailViews>ul.caution.orange a{color:#ff2e93 !important}",
    "#cont_qna .s_title,#cont_after .s_title{color:#171321 !important;font-weight:800 !important;letter-spacing:-.03em !important}",
    "#cont_qna .sBtn1{background:var(--tk-grad) !important;color:#fff !important;border:2px solid #171321 !important;border-radius:999px !important;font-weight:800 !important;box-shadow:3px 3px 0 rgba(23,19,33,.9) !important}",
    "#cont_qna .answer_per{background:#fff !important;color:#171321 !important;border:1.5px solid #e3d5ee !important;border-radius:999px !important;font-weight:700 !important}",
    "#cont_qna table,#cont_after table{background:#fff !important;border:2px solid #171321 !important;border-radius:16px !important;box-shadow:6px 6px 0 rgba(212,222,236,.95),14px 14px 28px rgba(23,19,33,.08) !important;border-collapse:separate !important;border-spacing:0 !important;overflow:hidden !important}",
    "#cont_qna .listTh,#cont_after .listTh{background:#14101f !important;color:#fff !important;border-color:rgba(255,255,255,.18) !important;font-weight:800 !important}",
    "#cont_qna td,#cont_after td{background:#fff !important;color:#171321 !important;border-color:#f0e6f5 !important}",
    "#cont_qna tr:hover td,#cont_after tr:hover td{background:#fff5fa !important}",
    "#cont_qna a,#cont_after a{color:#c2185b !important}",
    ".confirm_box,#qna_alert .center_box{background:#fff !important;border:2px solid #171321 !important;border-radius:18px !important;box-shadow:6px 6px 0 rgba(255,46,147,.85) !important;color:#171321 !important}",
    ".confirm_box .btn1,#qna_alert .btn1{background:var(--tk-grad) !important;color:#fff !important;border:2px solid #171321 !important;border-radius:999px !important;font-weight:800 !important}",
    ".confirm_box .btn4{background:#fff !important;color:#171321 !important;border:2px solid #171321 !important;border-radius:999px !important;font-weight:700 !important}"
  ].join("\n");
  try{
    var st=document.getElementById('tokiya-artmug-theme');
    if(!st){ st=document.createElement("style"); st.id="tokiya-artmug-theme"; (document.head||document.documentElement).appendChild(st); }
    st.textContent=CSS;
  }catch(e){}
})();

/* TOKIYA iframe 연동: 높이 자동 조절, 부모 화면 위치 전달, 앵커 스크롤, 모달 스크롤 잠금 */
(function(){
  'use strict';
  var ORIGIN = 'https://namabirukudasai.github.io';
  function frame(){ return document.getElementById('tokiya-frame'); }
  function sendViewport(){
    var f = frame();
    if(!f || !f.contentWindow) return;
    var r = f.getBoundingClientRect();
    f.contentWindow.postMessage({
      type:'tokiya:viewport',
      top: -r.top,
      height: window.innerHeight || document.documentElement.clientHeight
    }, ORIGIN);
  }
  var ticking = false;
  function schedule(){
    if(ticking) return;
    ticking = true;
    requestAnimationFrame(function(){ ticking = false; sendViewport(); });
  }
  window.addEventListener('message', function(e){
    if(e.origin !== ORIGIN) return;
    var d = e.data || {};
    var f = frame();
    if(d.type === 'tokiya:height' && f && +d.height > 0){
      f.style.height = Math.ceil(+d.height) + 'px';
      schedule();
    }else if(d.type === 'tokiya:scrollTo' && f){
      var y = f.getBoundingClientRect().top + (window.scrollY || window.pageYOffset || 0) + (+d.top || 0);
      window.scrollTo({top:y, behavior:'smooth'});
    }else if(d.type === 'tokiya:modal'){
      document.documentElement.style.overflow = d.open ? 'hidden' : '';
    }else if(d.type === 'tokiya:ready'){
      var fb = document.getElementById('tokiya-fallback');
      if(fb) fb.style.display = 'none';
      schedule();
    }
  });
  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('resize', schedule);
  window.addEventListener('load', schedule);
  schedule();
})();
