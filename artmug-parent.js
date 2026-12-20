/* TOKIYA 아트머그 페이지 전체 테마: 실제 아트머그 DOM id 기준.
   본문(#tokiya-page) 내부와 푸터는 건드리지 않고,
   레이아웃(위치·크기)은 바꾸지 않는다. */
(function(){
  'use strict';
  var CSS=[
    ":root{--tk-grad:linear-gradient(90deg,#ff7a59,#ff2e93);--tk-dark:linear-gradient(150deg,#171321,#2a1420);--tk-ink:#171321;--tk-pink:#ff2e93;--tk-line:#e6dfe8;--tk-sub:#8a7f92;--tk-body:#5b5266;--tk-shadow:0 4px 14px rgba(23,19,33,.06);--tk-shadow-dark:0 10px 24px rgba(23,19,33,.28);--tk-font:\"Pretendard Variable\",Pretendard,-apple-system,\"Apple SD Gothic Neo\",\"Noto Sans KR\",sans-serif}",
    "html{background:#fdfbff !important}",
    "body{margin:0 !important;background:linear-gradient(180deg,#fdfbff,#f3efff 45%,#fdfbff) !important;color:#171321 !important;font-family:var(--tk-font) !important;letter-spacing:-.02em !important;line-height:1.6 !important}",
    "#wrapBody{width:100% !important;background:transparent !important;font-family:var(--tk-font) !important;letter-spacing:-.02em !important}",
    ".siteWidth,.subContent{margin-left:auto !important;margin-right:auto !important;box-sizing:border-box !important}",
    "#topUtil{width:100% !important;box-sizing:border-box !important;background:var(--tk-dark) !important;border-bottom:none !important;box-shadow:var(--tk-shadow-dark) !important;color:#fff !important;font-family:var(--tk-font) !important}",
    "#topUtil .menuTop,#topUtil a{color:#fff !important;font-size:13px !important;font-weight:600 !important;letter-spacing:-.02em !important}",
    "#topUtil .menuTop:hover,#topUtil a:hover{background:transparent !important;color:#ff8fab !important}",
    "#logo{background:transparent !important}",
    "#logo a{display:inline-flex !important;align-items:center !important;justify-content:center !important;background:transparent !important;border-radius:0 !important;padding:0 !important;margin-top:8px !important;box-shadow:none !important;text-decoration:none !important}",
    "#logo img{display:block !important;filter:grayscale(1) brightness(.72) contrast(3.2) !important;mix-blend-mode:screen !important;background:transparent !important;max-height:44px !important;width:auto !important}",
    "#topbtn1,#topbtn2{display:inline-flex !important;align-items:center !important;justify-content:center !important;box-sizing:border-box !important;height:40px !important;min-height:40px !important;line-height:1.25 !important;padding:0 18px !important;margin:14px 0 0 8px !important;vertical-align:top !important;text-align:center !important;border-radius:999px !important;font-size:13px !important;letter-spacing:-.02em !important;box-shadow:none !important}",
    "#topbtn1{background:var(--tk-grad) !important;color:#fff !important;border:1.5px solid transparent !important;font-weight:700 !important}",
    "#topbtn2{background:transparent !important;color:#fff !important;border:1.5px solid #5b5266 !important;font-weight:700 !important}",
    "#topbtn1 p,#topbtn2 p{margin:0 !important;padding:0 !important;line-height:1.25 !important;color:#fff !important;font-size:13px !important}",
    "#topUtil .cnt_bbs{background:var(--tk-grad) !important;color:#fff !important;border-radius:999px !important;font-size:10px !important;font-weight:700 !important;padding:1px 6px !important}",
    "#topUtil .menuTop_s{background:#fff !important;border:1.5px solid var(--tk-line) !important;border-radius:14px !important;box-shadow:var(--tk-shadow-dark) !important;overflow:hidden !important;padding:6px !important;box-sizing:border-box !important}",
    "#topUtil .menuTop_s ul{background:#fff !important;margin:0 !important;padding:0 !important;border-radius:8px !important}",
    "#topUtil .menuTop_s a,#topUtil .menuTop_s p{color:#171321 !important;background:transparent !important;font-size:13px !important;font-weight:600 !important;line-height:1.6 !important;letter-spacing:-.02em !important}",
    "#topUtil .menuTop_s ul:hover{background:#fff0f4 !important}",
    "#topUtil .menuTop_s a:hover,#topUtil .menuTop_s a:hover p{color:#ff2e93 !important}",
    ".subContent,#detailViews,#cont_qna,#cont_after{font-family:var(--tk-font) !important;color:#171321 !important;letter-spacing:-.02em !important;line-height:1.6 !important}",
    "#goods_head .making{color:#ff2e93 !important;font-size:12.5px !important;font-weight:700 !important;letter-spacing:-.02em !important}",
    "#goods_head .goods_num{color:var(--tk-sub) !important;font-size:12.5px !important}",
    "#goods_head .goods_title{color:#171321 !important;font-size:20px !important;line-height:1.25 !important;font-weight:800 !important;letter-spacing:-.03em !important}",
    "#goods_head .goods_title a{color:#171321 !important}",
    "#goods_head .goods_title span{color:#ff2e93 !important}",
    "#goods_head button,#goods_head input[type=button],#goods_head input[type=submit],#goods_head a[class*=btn]{background:#fff !important;color:#171321 !important;border:1.5px solid var(--tk-line) !important;border-radius:999px !important;padding:8px 16px !important;min-height:38px !important;font-family:var(--tk-font) !important;font-size:12.5px !important;font-weight:700 !important;letter-spacing:-.02em !important;box-shadow:var(--tk-shadow) !important;cursor:pointer !important}",
    "#big_img,#big_img div{background:transparent !important;border:none !important;border-radius:0 !important;box-shadow:none !important}",
    "#big_img img{border:none !important;border-radius:0 !important;box-shadow:none !important;display:block !important}",
    "#profile,#goodsInfo,#goodsOrder{background:#fff !important;border:1.5px solid var(--tk-line) !important;border-radius:14px !important;box-shadow:var(--tk-shadow) !important;color:#171321 !important;box-sizing:border-box !important;padding:20px !important;margin-bottom:14px !important;overflow:visible !important}",
    "#profile{position:relative !important;text-align:center !important}",
    "#profile .icon_wish{position:absolute !important;top:14px !important;right:16px !important;margin:0 !important;padding:0 !important}",
    "#profile .face{margin:0 auto !important;padding:0 !important;text-align:center !important}",
    "#profile .round_face{margin:0 auto !important;border:1.5px solid var(--tk-line) !important;box-shadow:var(--tk-shadow) !important}",
    "#profile .nic_name{margin:18px 0 0 !important;padding:0 !important;text-align:center !important;font-size:20px !important;line-height:1.25 !important;font-weight:800 !important;letter-spacing:-.03em !important}",
    "#profile .nic_name a{color:#171321 !important}",
    "#profile .brief{margin:8px 0 0 !important;padding:0 !important;text-align:center !important;color:var(--tk-body) !important;font-size:13px !important;line-height:1.6 !important;letter-spacing:-.02em !important}",
    "#profile center{margin:16px 0 0 !important;padding:0 !important;text-align:center !important}",
    "#receive_Y{display:inline-flex !important;align-items:center !important;justify-content:center !important;margin:0 !important;padding:0 22px !important;min-height:40px !important;background:var(--tk-grad) !important;color:#fff !important;border:1.5px solid transparent !important;border-radius:999px !important;font-size:13px !important;font-weight:700 !important;line-height:1.25 !important;letter-spacing:-.02em !important;box-shadow:none !important}",
    "#profile .after{margin:16px 0 0 !important;padding:0 !important;display:flex !important;flex-direction:column !important;align-items:center !important;text-align:center !important;color:var(--tk-body) !important;font-size:13px !important;line-height:1.6 !important}",
    "#profile .after>div{float:none !important;clear:none !important;width:fit-content !important;max-width:100% !important;margin:0 auto 8px !important;padding:5px 16px !important;border-radius:999px !important;background:#fff0f4 !important;color:var(--tk-body) !important;text-align:center !important;box-sizing:border-box !important}",
    "#profile .after>div:last-child{margin-bottom:0 !important;padding:0 !important;background:transparent !important}",
    "#profile .contact{margin:16px 0 0 !important;padding:16px 20px !important;background:#fff0f4 !important;border:1.5px solid var(--tk-line) !important;border-radius:14px !important;color:var(--tk-body) !important;box-sizing:border-box !important;text-align:center !important;font-size:13px !important;line-height:1.6 !important}",
    "#profile .contact ul{margin:0 !important;padding:0 !important;text-align:center !important}",
    "#profile .contact>ul:first-child{margin-bottom:6px !important;color:#ff2e93 !important;font-weight:700 !important}",
    "#profile .contact a{color:var(--tk-body) !important}",
    "#goodsInfo .head,#goodsOrder .head{display:block !important;width:auto !important;box-sizing:border-box !important;margin:0 0 16px !important;padding:12px 16px !important;background:var(--tk-dark) !important;color:#fff !important;border:none !important;border-radius:14px !important;box-shadow:var(--tk-shadow-dark) !important;font-size:15px !important;line-height:1.25 !important;font-weight:800 !important;letter-spacing:-.03em !important;text-align:left !important}",
    "#goodsInfo>ul,#goodsOrder>ul{margin:0 !important;padding:0 !important;box-sizing:border-box !important}",
    "#goodsInfo .left_right_dl{box-sizing:border-box !important;margin:0 !important;padding:10px 0 !important;border-bottom:1px dotted #d8c9d6 !important;font-size:13px !important;line-height:1.6 !important}",
    "#goodsInfo .left_right_dl:last-child{border-bottom:none !important;padding-bottom:0 !important}",
    "#goodsInfo dl{margin:0 !important;color:var(--tk-sub) !important;font-size:13px !important;line-height:1.6 !important}",
    "#goodsInfo .left_right_dl dl:last-child{color:#171321 !important;font-weight:700 !important}",
    "#goodsOrder .goodsTitle_op{color:#171321 !important;font-size:13px !important;font-weight:700 !important;line-height:1.6 !important;letter-spacing:-.02em !important}",
    "#goodsOrder .opBox{background:#fff !important;border:1.5px solid var(--tk-line) !important;border-radius:10px !important;color:#171321 !important;box-sizing:border-box !important;font-family:var(--tk-font) !important;font-size:12.5px !important;line-height:1.6 !important;box-shadow:none !important}",
    "#goodsOrder .opBox div,#goodsOrder .opBox ul,#goodsOrder .opBox li{background:#fff !important;color:#171321 !important;font-family:var(--tk-font) !important;font-size:12.5px !important;line-height:1.6 !important}",
    "#goodsOrder .opBox div:hover,#goodsOrder .opBox li:hover{background:#fff0f4 !important;color:#ff2e93 !important}",
    "#goodsOrder input,#goodsOrder select{background:#fff !important;border:1.5px solid var(--tk-line) !important;border-radius:10px !important;color:#171321 !important;box-sizing:border-box !important;font-family:var(--tk-font) !important;font-size:12.5px !important;min-height:38px !important;padding:6px 10px !important}",
    "#goodsOrder input:focus,#goodsOrder select:focus{border-color:#ff2e93 !important;box-shadow:0 0 0 3px rgba(255,46,147,.15) !important;outline:none !important}",
    "#goodsOrder .addBtn{display:inline-flex !important;align-items:center !important;justify-content:center !important;box-sizing:border-box !important;min-height:40px !important;padding:0 20px !important;margin:0 !important;background:var(--tk-grad) !important;color:#fff !important;border:1.5px solid transparent !important;border-radius:999px !important;font-size:13px !important;font-weight:700 !important;line-height:1.25 !important;box-shadow:none !important;cursor:pointer !important}",
    "#goodsOrder .orderline{border-top:1px dotted #d8c9d6 !important;background:transparent !important;margin:16px 0 !important}",
    "#payment{box-sizing:border-box !important}",
    "#payment .totalTitle{color:#171321 !important;font-size:13px !important;font-weight:700 !important;line-height:1.6 !important}",
    "#payment .totalPrice,#payment .totalPrice font{color:#ff2e93 !important;font-size:23px !important;line-height:1.15 !important;font-weight:800 !important;letter-spacing:-.02em !important;font-variant-numeric:tabular-nums !important}",
    "#payment .btn_qna,#payment .btn_order{display:flex !important;align-items:center !important;justify-content:center !important;box-sizing:border-box !important;width:100% !important;min-height:44px !important;padding:10px 16px !important;border-radius:999px !important;font-size:13px !important;font-weight:700 !important;line-height:1.25 !important;letter-spacing:-.02em !important;text-align:center !important;cursor:pointer !important}",
    "#payment .btn_qna{background:#fff !important;color:#171321 !important;border:1.5px solid var(--tk-line) !important;box-shadow:var(--tk-shadow) !important}",
    "#payment .btn_qna font{color:#ff2e93 !important}",
    "#payment .btn_order{background:var(--tk-grad) !important;color:#fff !important;border:1.5px solid transparent !important;box-shadow:none !important}",
    "#detailViews .btn_open_btn{display:inline-flex !important;align-items:center !important;justify-content:center !important;box-sizing:border-box !important;min-height:44px !important;padding:10px 28px !important;background:var(--tk-grad) !important;color:#fff !important;border:1.5px solid transparent !important;border-radius:999px !important;font-size:13px !important;font-weight:700 !important;line-height:1.25 !important;box-shadow:none !important;cursor:pointer !important}",
    "#detailViews>ul.tcenter{background:transparent !important;border:none !important;border-radius:0 !important;box-shadow:none !important;color:#c2185b !important;font-size:12.5px !important;font-weight:700 !important;line-height:1.9 !important}",
    "#detailViews>ul.tcenter a{color:#c2185b !important}",
    "#detailViews>ul.caution{background:transparent !important;border:none !important;border-radius:0 !important;box-shadow:none !important;color:#171321 !important;font-size:13px !important;line-height:1.6 !important}",
    "#detailViews>ul.caution a{color:#171321 !important}",
    "#detailViews>ul.caution.orange,#detailViews>ul.caution.orange a{color:#ff2e93 !important}",
    "#cont_qna .s_title,#cont_after .s_title{color:#171321 !important;font-size:20px !important;line-height:1.25 !important;font-weight:800 !important;letter-spacing:-.03em !important}",
    "#cont_qna .sBtn1{display:inline-flex !important;align-items:center !important;justify-content:center !important;box-sizing:border-box !important;min-height:44px !important;padding:10px 20px !important;background:var(--tk-grad) !important;color:#fff !important;border:1.5px solid transparent !important;border-radius:999px !important;font-size:13px !important;font-weight:700 !important;line-height:1.25 !important;box-shadow:none !important;cursor:pointer !important}",
    "#cont_qna .answer_per{background:#fff !important;color:var(--tk-body) !important;border:1.5px solid var(--tk-line) !important;border-radius:999px !important;padding:8px 16px !important;font-size:12.5px !important;font-weight:700 !important;box-shadow:var(--tk-shadow) !important}",
    "#cont_qna table,#cont_after table{background:#fff !important;border:1.5px solid var(--tk-line) !important;border-radius:14px !important;box-shadow:var(--tk-shadow) !important;border-collapse:separate !important;border-spacing:0 !important;overflow:hidden !important;font-size:13px !important;line-height:1.6 !important}",
    "#cont_qna .listTh,#cont_after .listTh{background:var(--tk-dark) !important;color:#fff !important;border-color:rgba(255,255,255,.14) !important;font-size:12.5px !important;font-weight:700 !important;line-height:1.6 !important;padding:10px 8px !important}",
    "#cont_qna td,#cont_after td{background:#fff !important;color:#171321 !important;border-color:#f0e6f5 !important;font-size:13px !important;line-height:1.6 !important;padding:10px 8px !important}",
    "#cont_qna tr:hover td,#cont_after tr:hover td{background:#fff5fa !important}",
    "#cont_qna a,#cont_after a{color:#c2185b !important}",
    "#paging2,#paging3{text-align:center !important;margin:16px 0 0 !important;font-family:var(--tk-font) !important}",
    "#paging2 a,#paging3 a,#paging2 span,#paging3 span,#paging2 b,#paging3 b{display:inline-flex !important;align-items:center !important;justify-content:center !important;box-sizing:border-box !important;min-width:36px !important;min-height:36px !important;padding:6px 10px !important;margin:0 2px !important;background:#fff !important;color:#171321 !important;border:1.5px solid var(--tk-line) !important;border-radius:999px !important;font-size:12.5px !important;font-weight:700 !important;line-height:1.25 !important;text-decoration:none !important;box-shadow:var(--tk-shadow) !important}",
    "#paging2 a:hover,#paging3 a:hover{background:#fff0f4 !important;color:#ff2e93 !important}",
    "#paging2 .on,#paging3 .on,#paging2 b,#paging3 b{background:var(--tk-grad) !important;color:#fff !important;border-color:transparent !important}",
    ".confirm_box,#qna_alert .center_box{background:#fff !important;border:1.5px solid var(--tk-line) !important;border-radius:14px !important;box-shadow:var(--tk-shadow-dark) !important;color:#171321 !important;font-family:var(--tk-font) !important;font-size:13px !important;line-height:1.6 !important;letter-spacing:-.02em !important;padding:20px !important;box-sizing:border-box !important}",
    ".confirm_box .btn1,#qna_alert .btn1{display:inline-flex !important;align-items:center !important;justify-content:center !important;min-height:44px !important;padding:10px 24px !important;background:var(--tk-grad) !important;color:#fff !important;border:1.5px solid transparent !important;border-radius:999px !important;font-size:13px !important;font-weight:700 !important;line-height:1.25 !important;box-shadow:none !important;cursor:pointer !important}",
    ".confirm_box .btn4{display:inline-flex !important;align-items:center !important;justify-content:center !important;min-height:44px !important;padding:10px 24px !important;background:#fff !important;color:#171321 !important;border:1.5px solid var(--tk-line) !important;border-radius:999px !important;font-size:13px !important;font-weight:700 !important;line-height:1.25 !important;box-shadow:var(--tk-shadow) !important;cursor:pointer !important}",
    "#profile *,#goodsInfo *,#goodsOrder *{box-sizing:border-box !important}",
    "#profile ul,#profile ol,#goodsInfo ul,#goodsInfo ol,#goodsInfo dl,#goodsOrder ul,#goodsOrder ol,#goodsOrder li,#goodsOrder form,#goodsOrder #optionPrice,#goodsOrder #optionDiv,#goodsOrder #optionResult{margin:0 !important;padding:0 !important;list-style:none !important;border:none !important;float:none !important;width:auto !important;max-width:100% !important}",
    "#profile center{display:flex !important;justify-content:center !important;width:100% !important;margin:16px 0 0 !important;padding:0 !important}",
    "#receive_Y{flex:none !important;width:auto !important;min-width:168px !important;max-width:100% !important;white-space:nowrap !important;padding:0 28px !important}",
    "#profile .after{width:100% !important;align-items:center !important;text-align:center !important}",
    "#profile .after>div{align-self:center !important;width:auto !important;max-width:100% !important;margin:0 auto 8px !important;padding:0 !important;background:transparent !important;text-align:center !important}",
    "#profile .after>div:first-child{width:fit-content !important;padding:5px 18px !important;background:#fff0f4 !important;border-radius:999px !important}",
    "#profile .after>div:last-child{margin-bottom:0 !important}",
    "#profile .contact{width:100% !important;padding:16px 20px !important}",
    "#goodsInfo .head,#goodsOrder .head{width:100% !important;padding:12px 16px !important;margin:0 0 8px !important}",
    "#goodsInfo>ul.cf{width:100% !important;padding:0 !important}",
    "#goodsInfo .left_right_dl{display:flex !important;align-items:baseline !important;justify-content:space-between !important;gap:16px !important;width:100% !important;padding:10px 16px !important;border-bottom:1px dotted #d8c9d6 !important}",
    "#goodsInfo .left_right_dl:last-child{border-bottom:none !important}",
    "#goodsInfo .left_right_dl dl:first-child{flex:1 1 auto !important;min-width:0 !important;text-align:left !important}",
    "#goodsInfo .left_right_dl dl:last-child{flex:none !important;text-align:right !important;white-space:nowrap !important}",
    "#goodsOrder .orderInp,#goodsOrder form{width:100% !important}",
    "#goodsOrder #optionDiv .clearfix{display:flex !important;align-items:center !important;gap:12px !important;width:100% !important;margin:0 !important;padding:5px 16px !important}",
    "#goodsOrder .goodsTitle_op{flex:0 0 84px !important;min-width:0 !important;margin:0 !important;padding:0 !important;text-align:left !important}",
    "#goodsOrder .goodsText{flex:1 1 auto !important;min-width:0 !important;width:auto !important;margin:0 !important;padding:0 !important;float:none !important}",
    "#goodsOrder .opBox{position:relative !important;width:100% !important;max-width:100% !important;height:40px !important;min-height:40px !important;margin:0 !important;padding:0 12px !important;display:flex !important;align-items:center !important;overflow:visible !important}",
    "#goodsOrder .opBox>div{max-width:100% !important}",
    "#goodsOrder .opBox ul{width:100% !important;left:0 !important;right:auto !important}",
    "#goodsOrder .space{display:none !important;height:0 !important;margin:0 !important;padding:0 !important}",
    "#goodsOrder li.cf{display:flex !important;flex-wrap:wrap !important;align-items:center !important;gap:8px !important;width:100% !important;margin:0 !important;padding:10px 16px 0 !important}",
    "#goodsOrder li.cf .goodsTitle_op{flex:0 0 100% !important;margin:0 !important}",
    "#goodsOrder input.add_price{flex:1 1 auto !important;min-width:0 !important;width:auto !important;height:40px !important;min-height:40px !important;margin:0 !important}",
    "#goodsOrder li.cf>.right{flex:none !important;float:none !important;width:auto !important;margin:0 !important;padding:0 !important}",
    "#goodsOrder .addBtn{flex:none !important;width:auto !important;min-width:64px !important;height:40px !important;min-height:40px !important;padding:0 18px !important;white-space:nowrap !important}",
    "#goodsOrder #optionResult{width:100% !important;padding:0 16px !important}",
    "#goodsOrder .orderline{margin:16px 16px 0 !important}",
    "#payment{width:100% !important;margin:0 !important;padding:14px 16px 0 !important}",
    "#payment ul{width:100% !important;margin:0 !important;padding:0 !important}",
    "#payment>ul:first-child{display:flex !important;align-items:center !important;justify-content:space-between !important;gap:16px !important}",
    "#payment .totalTitle{flex:none !important;margin:0 !important;padding:0 !important;text-align:left !important}",
    "#payment .totalPrice{flex:none !important;margin:0 !important;padding:0 !important;text-align:right !important;white-space:nowrap !important}",
    "#payment ul.clear{display:none !important;height:0 !important}",
    "#payment .guide{margin:12px 0 !important;padding:0 !important;text-align:center !important}",
    "#payment .btn_qna,#payment .btn_order{width:100% !important;max-width:100% !important;margin:0 !important}",
    "#payment .btn_qna{margin-bottom:10px !important}",
    "#goodsOrder input,#goodsOrder select{max-width:100% !important}"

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
