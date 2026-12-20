/* TOKIYA 아트머그 페이지 전체 테마 (단일 레이어).
   자간/행간/크기는 :root 토큰만 쓴다: 표시·버튼·라벨=카페24 써라운드
   (ls-display/lh-single, 제목은 lh-title), 작은 본문=프리텐다드(ls-body/lh-body).
   본문(#tokiya-page) 내부와 푸터는 건드리지 않는다. */
(function(){
  'use strict';
  var CSS=[
    "@font-face{font-family:'Cafe24 Ssurround';src:url('https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_2105_2@1.0/Cafe24Ssurround.woff') format('woff');font-weight:normal;font-display:swap}",
    "@font-face{font-family:'Pretendard Variable';font-style:normal;font-display:swap;font-weight:45 920;src:url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/woff2/PretendardVariable.woff2') format('woff2-variations')}",
    ":root{--tk-grad:linear-gradient(90deg,#ff7a59,#ff2e93);--tk-dark:linear-gradient(150deg,#171321,#2a1420);--tk-ink:#171321;--tk-pink:#ff2e93;--tk-line:#e6dfe8;--tk-sub:#8a7f92;--tk-body:#5b5266;--tk-shadow:0 4px 14px rgba(23,19,33,.06);--tk-shadow-dark:0 10px 24px rgba(23,19,33,.28);--tk-border:1.5px solid var(--tk-line);--tk-radius:14px;--tk-radius-sm:10px;--tk-pill:999px;--tk-font-display:'Cafe24 Ssurround','Pretendard Variable',Pretendard,-apple-system,'Apple SD Gothic Neo','Noto Sans KR',sans-serif;--tk-font-body:'Pretendard Variable',Pretendard,-apple-system,'Apple SD Gothic Neo','Noto Sans KR',sans-serif;--tk-fs-title:20px;--tk-fs-head:15px;--tk-fs-body:13px;--tk-fs-small:12px;--tk-fs-xs:11px;--tk-fs-price:22px;--tk-fs-top:18px;--tk-ls-display:-.02em;--tk-ls-body:-.02em;--tk-lh-title:1.3;--tk-lh-single:1.35;--tk-lh-body:1.6;--tk-lh-loose:1.7;--tk-lh-price:1.2}",
    /* 0. 기본·상단 바 */
    "html{background:#fdfbff !important}",
    "body{margin:0 !important;background:#fdfbff !important;color:#171321 !important;font-family:var(--tk-font-body) !important;letter-spacing:var(--tk-ls-body) !important;line-height:var(--tk-lh-body) !important}",
    "#wrapBody{width:100% !important;background:transparent !important;font-family:var(--tk-font-body) !important;letter-spacing:var(--tk-ls-body) !important}",
    ".siteWidth{margin-left:auto !important;margin-right:auto !important;box-sizing:border-box !important}",
    ".subContent{margin-left:auto !important;margin-right:auto !important;box-sizing:border-box !important;font-family:var(--tk-font-body) !important;color:#171321 !important;letter-spacing:var(--tk-ls-body) !important;line-height:var(--tk-lh-body) !important}",
    "#topUtil{width:100% !important;box-sizing:border-box !important;background:var(--tk-dark) !important;border-bottom:none !important;box-shadow:var(--tk-shadow-dark) !important;color:#fff !important;font-family:var(--tk-font-display) !important;letter-spacing:var(--tk-ls-display) !important;line-height:var(--tk-lh-single) !important;font-size:var(--tk-fs-top) !important;overflow:visible !important}",
    "#topUtil .siteWidth{overflow:visible !important;background:transparent !important}",
    "#topUtil .right{background:transparent !important;height:auto !important;overflow:visible !important}",
    "#topUtil .right>a{background:transparent !important;display:block !important;text-decoration:none !important}",
    "#topUtil .right>a:hover{background:transparent !important}",
    "#topUtil .menuTop{display:inline-flex !important;align-items:center !important;justify-content:center !important;box-sizing:border-box !important;height:48px !important;min-height:48px !important;margin:10px 0 0 !important;padding:0 16px !important;overflow:visible !important;vertical-align:top !important;background:transparent !important;line-height:var(--tk-lh-single) !important}",
    "#topUtil .menuTop,#topUtil a{color:#fff !important;font-size:var(--tk-fs-top) !important;font-weight:400 !important;letter-spacing:var(--tk-ls-display) !important;font-family:var(--tk-font-display) !important;line-height:var(--tk-lh-single) !important}",
    "#topUtil .menuTop:hover,#topUtil a:hover{background:transparent !important;color:#ff8fab !important}",
    "#logo{background:transparent !important}",
    "#logo a,#logo a:hover{display:inline-flex !important;align-items:center !important;justify-content:center !important;background:transparent !important;background-color:transparent !important;border:none !important;border-radius:0 !important;padding:0 !important;margin-top:10px !important;box-shadow:none !important;outline:none !important;text-decoration:none !important}",
    "#logo img{display:block !important;content:url(data:image/png;filter:none !important;mix-blend-mode:normal !important;background:transparent !important;background-color:transparent !important;border:none !important;border-radius:0 !important;box-shadow:none !important;height:48px !important;max-height:48px !important;width:auto !important}",
    "#topUtil .right:has(#topbtn1){background:transparent !important;background-color:transparent !important;height:auto !important;overflow:visible !important}",
    "#topUtil .right>a:has(>#topbtn1),#topUtil .right>a:has(>#topbtn1):hover{display:inline-flex !important;align-items:center !important;justify-content:center !important;box-sizing:border-box !important;height:48px !important;min-height:48px !important;max-height:48px !important;margin:10px 0 0 10px !important;padding:0 !important;vertical-align:top !important;background:var(--tk-grad) !important;background-color:#ff2e93 !important;border:2px solid transparent !important;border-radius:var(--tk-pill) !important;overflow:hidden !important;text-decoration:none !important;box-shadow:none !important;line-height:1 !important}",
    "#topbtn1{display:inline-flex !important;align-items:center !important;justify-content:center !important;box-sizing:border-box !important;height:48px !important;min-height:48px !important;max-height:48px !important;flex:0 0 auto !important;line-height:1 !important;padding:0 32px !important;margin:0 !important;vertical-align:top !important;text-align:center !important;border-radius:var(--tk-pill) !important;font-size:var(--tk-fs-top) !important;letter-spacing:var(--tk-ls-display) !important;box-shadow:none !important;background:var(--tk-grad) !important;background-color:#ff2e93 !important;color:#fff !important;border:none !important;font-weight:400 !important;font-family:var(--tk-font-display) !important;overflow:hidden !important;white-space:nowrap !important}",
    "#topbtn2{display:inline-flex !important;align-items:center !important;justify-content:center !important;box-sizing:border-box !important;height:48px !important;min-height:48px !important;line-height:var(--tk-lh-single) !important;padding:0 32px !important;margin:10px 0 0 10px !important;vertical-align:top !important;text-align:center !important;border-radius:var(--tk-pill) !important;font-size:var(--tk-fs-top) !important;letter-spacing:var(--tk-ls-display) !important;box-shadow:none !important;background:transparent !important;color:#fff !important;border:2px solid #fff !important;font-weight:400 !important;font-family:var(--tk-font-display) !important}",
    "#topbtn1 p,#topbtn2 p{margin:0 !important;padding:0 !important;line-height:var(--tk-lh-single) !important;color:#fff !important;font-size:var(--tk-fs-top) !important;font-family:var(--tk-font-display) !important;letter-spacing:var(--tk-ls-display) !important}",
    "#topUtil #topbtn1:hover,#topUtil #topbtn1:hover p{background:var(--tk-grad) !important;color:#fff !important}",
    "#topUtil #topbtn2:hover,#topUtil #topbtn2:hover p{background:rgba(255,255,255,.08) !important;color:#fff !important}",
    "#topUtil .cnt_bbs{background:var(--tk-grad) !important;color:#fff !important;border-radius:var(--tk-pill) !important;font-size:var(--tk-fs-xs) !important;font-weight:700 !important;padding:1px 6px !important;font-family:var(--tk-font-display) !important;letter-spacing:var(--tk-ls-display) !important;line-height:var(--tk-lh-single) !important}",
    "#topUtil .menuTop_s{background:#fff !important;border:var(--tk-border) !important;border-radius:var(--tk-radius) !important;box-shadow:var(--tk-shadow-dark) !important;overflow:hidden !important;padding:6px !important;box-sizing:border-box !important}",
    "#topUtil .menuTop_s ul{background:#fff !important;margin:0 !important;padding:0 !important;border-radius:8px !important}",
    "#topUtil .menuTop_s a,#topUtil .menuTop_s p{color:#171321 !important;background:transparent !important;font-size:var(--tk-fs-body) !important;font-weight:400 !important;line-height:var(--tk-lh-single) !important;letter-spacing:var(--tk-ls-display) !important;font-family:var(--tk-font-display) !important}",
    "#topUtil .menuTop_s ul:hover{background:#fff0f4 !important}",
    "#topUtil .menuTop_s a:hover,#topUtil .menuTop_s a:hover p{color:#ff2e93 !important}",
    "#topUtil p,#topUtil span{font-family:var(--tk-font-display) !important;letter-spacing:var(--tk-ls-display) !important;line-height:var(--tk-lh-single) !important;font-size:var(--tk-fs-top) !important}",
    "#topUtil .menuTop,#topUtil .menuTop *,#topbtn1,#topbtn1 *,#topbtn2,#topbtn2 *{font-family:var(--tk-font-display) !important;font-size:var(--tk-fs-top) !important;font-weight:400 !important;letter-spacing:var(--tk-ls-display) !important;line-height:var(--tk-lh-single) !important}",
    "#topUtil .cnt_bbs{font-size:var(--tk-fs-xs) !important}",
    "#topUtil #topbtn1,#topUtil #topbtn1 *{line-height:1 !important}",
    /* 1. 상품 헤더 */
    "#goods_head .making{color:#ff2e93 !important;font-size:var(--tk-fs-small) !important;font-weight:700 !important;letter-spacing:var(--tk-ls-display) !important;font-family:var(--tk-font-display) !important;line-height:var(--tk-lh-single) !important}",
    "#goods_head .goods_num{color:var(--tk-sub) !important;font-size:var(--tk-fs-small) !important;letter-spacing:var(--tk-ls-body) !important;line-height:var(--tk-lh-body) !important}",
    "#goods_head .goods_title{color:#171321 !important;font-size:var(--tk-fs-title) !important;line-height:var(--tk-lh-title) !important;font-weight:800 !important;letter-spacing:var(--tk-ls-display) !important;font-family:var(--tk-font-display) !important}",
    "#goods_head .goods_title a{color:#171321 !important}",
    "#goods_head .goods_title span{color:#ff2e93 !important}",
    "#goods_head button,#goods_head input[type=button],#goods_head input[type=submit],#goods_head a[class*=btn]{background:#fff !important;color:#171321 !important;border:var(--tk-border) !important;border-radius:var(--tk-pill) !important;padding:8px 16px !important;min-height:38px !important;font-family:var(--tk-font-display) !important;font-size:var(--tk-fs-small) !important;font-weight:700 !important;letter-spacing:var(--tk-ls-display) !important;box-shadow:var(--tk-shadow) !important;cursor:pointer !important;line-height:var(--tk-lh-single) !important}",
    "#big_img,#big_img div{background:transparent !important;border:none !important;border-radius:0 !important;box-shadow:none !important}",
    "#big_img img{border:none !important;border-radius:0 !important;box-shadow:none !important;display:block !important}",
    /* 2. 프로필 */
    "#profile{background:#fff !important;border:var(--tk-border) !important;border-radius:var(--tk-radius) !important;box-shadow:var(--tk-shadow) !important;color:#171321 !important;box-sizing:border-box !important;padding:28px 24px 24px !important;margin-bottom:14px !important;overflow:visible !important;position:relative !important;text-align:center !important;width:100% !important;max-width:100% !important;display:flex !important;flex-direction:column !important;align-items:center !important}",
    "#profile>*{float:none !important;clear:both !important;flex:0 0 auto !important}",
    "#profile .icon_wish{position:absolute !important;top:14px !important;right:16px !important;margin:0 !important;padding:0 !important}",
    "#profile>.face{margin:0 !important;padding:0 !important;text-align:center !important;width:100% !important;max-width:100% !important;box-sizing:border-box !important;float:none !important;clear:both !important}",
    "#profile .round_face{margin:0 auto !important;border:var(--tk-border) !important;box-shadow:var(--tk-shadow) !important;display:block !important;width:116px !important;height:116px !important;padding:0 !important;border-radius:50% !important;overflow:hidden !important;background-size:cover !important;background-position:center !important;box-sizing:border-box !important}",
    "#profile>.nic_name{margin:16px 0 0 !important;padding:0 !important;text-align:center !important;font-size:21px !important;line-height:var(--tk-lh-title) !important;font-weight:800 !important;letter-spacing:var(--tk-ls-display) !important;font-family:var(--tk-font-display) !important;width:100% !important;max-width:100% !important;box-sizing:border-box !important;float:none !important;clear:both !important}",
    "#profile .nic_name a{color:#171321 !important}",
    "#profile>.brief{margin:8px 0 0 !important;padding:0 8px !important;text-align:center !important;color:var(--tk-body) !important;font-size:var(--tk-fs-body) !important;line-height:var(--tk-lh-body) !important;letter-spacing:var(--tk-ls-body) !important;width:100% !important;max-width:100% !important;box-sizing:border-box !important;float:none !important;clear:both !important}",
    "#profile>center,#profile center{margin:18px auto 0 !important;padding:0 !important;text-align:center !important;width:100% !important;max-width:100% !important;box-sizing:border-box !important;float:none !important;clear:both !important;display:block !important}",
    "#receive_Y{display:flex !important;align-items:center !important;justify-content:center !important;flex:0 0 auto !important;width:max-content !important;min-width:0 !important;max-width:100% !important;height:38px !important;min-height:38px !important;margin:0 auto !important;float:none !important;clear:both !important;padding:0 30px !important;background:var(--tk-grad) !important;color:#fff !important;border:1.5px solid transparent !important;border-radius:var(--tk-pill) !important;font-size:var(--tk-fs-body) !important;font-weight:700 !important;line-height:1 !important;letter-spacing:var(--tk-ls-display) !important;box-shadow:none !important;font-family:var(--tk-font-display) !important;white-space:nowrap !important;box-sizing:border-box !important}",
    "#profile>.after,#profile .after{margin:12px auto 0 !important;padding:0 !important;display:flex !important;flex-direction:column !important;align-items:center !important;text-align:center !important;color:var(--tk-body) !important;font-size:var(--tk-fs-body) !important;line-height:var(--tk-lh-body) !important;width:100% !important;max-width:100% !important;box-sizing:border-box !important;float:none !important;clear:both !important;flex-wrap:nowrap !important;justify-content:center !important;gap:8px !important;list-style:none !important;letter-spacing:var(--tk-ls-body) !important}",

    "#profile>.contact{margin:18px 0 0 !important;padding:18px 16px !important;background:#fff0f4 !important;border:var(--tk-border) !important;border-radius:var(--tk-radius) !important;color:var(--tk-body) !important;box-sizing:border-box !important;text-align:center !important;font-size:var(--tk-fs-body) !important;line-height:var(--tk-lh-body) !important;width:100% !important;max-width:100% !important;float:none !important;clear:both !important;letter-spacing:var(--tk-ls-body) !important}",
    "#profile .contact ul{margin:0 !important;padding:0 !important;text-align:center !important}",
    "#profile .contact>ul:first-child{margin-bottom:6px !important;color:#ff2e93 !important;font-weight:700 !important}",
    "#profile .contact a{color:var(--tk-body) !important}",
    "#profile .face a{display:block !important;width:fit-content !important;margin:0 auto !important}",
    "#profile>.after>div,#profile .after>div{display:inline-flex !important;align-items:center !important;justify-content:center !important;gap:6px !important;flex:0 0 auto !important;float:none !important;clear:both !important;width:auto !important;max-width:100% !important;height:36px !important;margin:0 auto !important;padding:0 16px !important;background:#fff !important;border:var(--tk-border) !important;border-radius:var(--tk-pill) !important;text-align:center !important;box-sizing:border-box !important;line-height:1 !important;font-family:var(--tk-font-display) !important;letter-spacing:var(--tk-ls-display) !important;font-size:var(--tk-fs-small) !important;min-height:36px !important;white-space:nowrap !important;overflow:visible !important}",
    "#profile .after>div:first-child{background:#fff0f4 !important}",
    "#profile .after>div:last-child{display:none !important}",
    "#profile .after b{display:inline-flex !important;align-items:center !important;justify-content:center !important;min-width:22px !important;padding:1px 7px !important;background:var(--tk-grad) !important;color:#fff !important;border-radius:var(--tk-pill) !important;line-height:var(--tk-lh-single) !important;font-family:var(--tk-font-display) !important;letter-spacing:var(--tk-ls-display) !important;font-size:var(--tk-fs-small) !important}",
    "#profile>.clear{display:none !important}",
    /* 3. 상세 옵션 */
    "#goodsInfo{background:#fff !important;border:var(--tk-border) !important;border-radius:var(--tk-radius) !important;box-shadow:var(--tk-shadow) !important;color:#171321 !important;box-sizing:border-box !important;padding:24px !important;margin-bottom:14px !important;overflow:visible !important;width:100% !important;max-width:100% !important}",
    "#goodsInfo .head{display:block !important;width:100% !important;box-sizing:border-box !important;margin:0 0 16px !important;padding:14px 16px !important;background:var(--tk-dark) !important;color:#fff !important;border:none !important;border-radius:var(--tk-radius) !important;box-shadow:var(--tk-shadow-dark) !important;font-size:var(--tk-fs-head) !important;line-height:var(--tk-lh-single) !important;font-weight:800 !important;letter-spacing:var(--tk-ls-display) !important;text-align:center !important;font-family:var(--tk-font-display) !important}",
    "#goodsInfo>ul{margin:0 !important;padding:0 !important;box-sizing:border-box !important}",
    "#goodsInfo .left_right_dl{box-sizing:border-box !important;margin:0 !important;padding:12px 8px !important;border-bottom:1px dotted #d8c9d6 !important;font-size:var(--tk-fs-body) !important;line-height:var(--tk-lh-body) !important;display:flex !important;align-items:baseline !important;justify-content:space-between !important;gap:16px !important;width:100% !important;letter-spacing:var(--tk-ls-body) !important}",
    "#goodsInfo .left_right_dl:last-child{border-bottom:none !important;padding-bottom:0 !important}",
    "#goodsInfo dl{margin:0 !important;color:var(--tk-sub) !important;font-size:var(--tk-fs-body) !important;line-height:var(--tk-lh-body) !important;letter-spacing:var(--tk-ls-body) !important}",
    "#goodsInfo .left_right_dl dl:last-child{color:#171321 !important;font-weight:700 !important;flex:none !important;text-align:right !important}",
    "#goodsInfo>ul.cf{width:100% !important;margin:0 !important;padding:0 !important;box-sizing:border-box !important}",
    "#goodsInfo .left_right_dl dl{margin:0 !important;padding:0 !important;float:none !important}",
    "#goodsInfo .left_right_dl dl:first-child{flex:1 1 auto !important;min-width:0 !important;text-align:left !important}",
    /* 4. 가격 옵션·결제 */
    "#goodsOrder{background:#fff !important;border:var(--tk-border) !important;border-radius:var(--tk-radius) !important;box-shadow:var(--tk-shadow) !important;color:#171321 !important;box-sizing:border-box !important;padding:24px !important;margin-bottom:14px !important;overflow:visible !important;width:100% !important;max-width:100% !important}",
    "#goodsOrder .head{display:block !important;width:100% !important;box-sizing:border-box !important;margin:0 0 16px !important;padding:14px 16px !important;background:var(--tk-dark) !important;color:#fff !important;border:none !important;border-radius:var(--tk-radius) !important;box-shadow:var(--tk-shadow-dark) !important;font-size:var(--tk-fs-head) !important;line-height:var(--tk-lh-single) !important;font-weight:800 !important;letter-spacing:var(--tk-ls-display) !important;text-align:center !important;font-family:var(--tk-font-display) !important}",
    "#goodsOrder>ul{margin:0 !important;padding:0 !important;box-sizing:border-box !important}",
    "#goodsOrder .goodsTitle_op{color:#171321 !important;font-size:var(--tk-fs-body) !important;font-weight:700 !important;line-height:var(--tk-lh-single) !important;letter-spacing:var(--tk-ls-display) !important;font-family:var(--tk-font-display) !important;float:none !important;width:auto !important;margin:0 !important;padding:0 !important;text-align:left !important}",
    "#goodsOrder .opBox{background:#fff !important;border:var(--tk-border) !important;border-radius:var(--tk-radius-sm) !important;color:#171321 !important;box-sizing:border-box !important;font-family:var(--tk-font-body) !important;font-size:var(--tk-fs-small) !important;line-height:var(--tk-lh-body) !important;box-shadow:none !important;position:relative !important;float:none !important;display:flex !important;align-items:center !important;width:100% !important;max-width:100% !important;height:44px !important;min-height:44px !important;margin:0 !important;padding:0 14px !important;overflow:visible !important;white-space:nowrap !important;letter-spacing:var(--tk-ls-body) !important}",
    "#goodsOrder .opBox div{background:#fff !important;color:#171321 !important;font-family:var(--tk-font-body) !important;font-size:var(--tk-fs-small) !important;line-height:var(--tk-lh-body) !important;letter-spacing:var(--tk-ls-body) !important}",
    "#goodsOrder .opBox ul{background:#fff !important;color:#171321 !important;font-family:var(--tk-font-body) !important;font-size:var(--tk-fs-small) !important;line-height:var(--tk-lh-body) !important;position:absolute !important;top:calc(100% + 6px) !important;left:0 !important;right:auto !important;width:100% !important;max-width:100% !important;margin:0 !important;padding:6px !important;box-sizing:border-box !important;border:var(--tk-border) !important;border-radius:var(--tk-radius-sm) !important;box-shadow:var(--tk-shadow-dark) !important;overflow:hidden !important;letter-spacing:var(--tk-ls-body) !important;z-index:30 !important}",
    "#goodsOrder .opBox li{background:#fff !important;color:#171321 !important;font-family:var(--tk-font-body) !important;font-size:var(--tk-fs-small) !important;line-height:var(--tk-lh-body) !important;padding:8px 12px !important;border-radius:8px !important;text-align:left !important;letter-spacing:var(--tk-ls-body) !important;white-space:normal !important;word-break:keep-all !important;overflow-wrap:break-word !important}",
    "#goodsOrder .opBox div:hover,#goodsOrder .opBox li:hover{background:#fff0f4 !important;color:#ff2e93 !important}",
    "#goodsOrder input,#goodsOrder select{background:#fff !important;border:var(--tk-border) !important;border-radius:var(--tk-radius-sm) !important;color:#171321 !important;box-sizing:border-box !important;font-family:var(--tk-font-body) !important;font-size:var(--tk-fs-small) !important;min-height:38px !important;padding:6px 10px !important;letter-spacing:var(--tk-ls-body) !important;line-height:var(--tk-lh-body) !important}",
    "#goodsOrder input:focus,#goodsOrder select:focus{border-color:#ff2e93 !important;box-shadow:0 0 0 3px rgba(255,46,147,.15) !important;outline:none !important}",
    "#goodsOrder .addBtn{display:inline-flex !important;align-items:center !important;justify-content:center !important;box-sizing:border-box !important;min-height:44px !important;padding:0 18px !important;margin:0 !important;background:var(--tk-grad) !important;color:#fff !important;border:1.5px solid transparent !important;border-radius:var(--tk-pill) !important;font-size:var(--tk-fs-body) !important;font-weight:700 !important;line-height:var(--tk-lh-single) !important;box-shadow:none !important;cursor:pointer !important;font-family:var(--tk-font-display) !important;letter-spacing:var(--tk-ls-display) !important;width:auto !important;min-width:72px !important;height:44px !important;white-space:nowrap !important}",
    "#goodsOrder .orderline{border-top:1px dotted #d8c9d6 !important;background:transparent !important;margin:16px 8px 0 !important;padding:0 !important}",
    "#payment{box-sizing:border-box !important;width:100% !important;max-width:100% !important;margin:0 !important;padding:16px 8px 0 !important}",
    "#payment .totalTitle{color:#171321 !important;font-size:var(--tk-fs-body) !important;font-weight:700 !important;line-height:var(--tk-lh-single) !important;font-family:var(--tk-font-display) !important;letter-spacing:var(--tk-ls-display) !important;float:none !important;margin:0 !important;padding:0 !important}",
    "#payment .totalPrice{color:#ff2e93 !important;font-size:var(--tk-fs-price) !important;line-height:var(--tk-lh-price) !important;font-weight:800 !important;letter-spacing:var(--tk-ls-display) !important;font-variant-numeric:tabular-nums !important;float:none !important;margin:0 !important;padding:0 !important;text-align:right !important;white-space:nowrap !important;font-family:var(--tk-font-display) !important}",
    "#payment .totalPrice font{color:#ff2e93 !important;font-size:var(--tk-fs-price) !important;line-height:var(--tk-lh-price) !important;font-weight:800 !important;letter-spacing:var(--tk-ls-display) !important;font-variant-numeric:tabular-nums !important;font-family:var(--tk-font-display) !important}",
    "#payment .btn_qna{display:flex !important;align-items:center !important;justify-content:center !important;box-sizing:border-box !important;width:100% !important;min-height:52px !important;padding:12px 16px !important;border-radius:var(--tk-pill) !important;font-size:var(--tk-fs-body) !important;font-weight:700 !important;line-height:var(--tk-lh-single) !important;letter-spacing:var(--tk-ls-display) !important;text-align:center !important;cursor:pointer !important;background:#fff !important;color:#171321 !important;border:var(--tk-border) !important;box-shadow:var(--tk-shadow) !important;font-family:var(--tk-font-display) !important;float:none !important;max-width:100% !important;margin:0 !important}",
    "#payment .btn_order{display:flex !important;align-items:center !important;justify-content:center !important;box-sizing:border-box !important;width:100% !important;min-height:52px !important;padding:12px 16px !important;border-radius:var(--tk-pill) !important;font-size:var(--tk-fs-body) !important;font-weight:700 !important;line-height:var(--tk-lh-single) !important;letter-spacing:var(--tk-ls-display) !important;text-align:center !important;cursor:pointer !important;background:var(--tk-grad) !important;color:#fff !important;border:1.5px solid transparent !important;box-shadow:none !important;font-family:var(--tk-font-display) !important;float:none !important;max-width:100% !important;margin:0 !important}",
    "#payment .btn_qna font{color:#ff2e93 !important}",
    "#goodsOrder .orderInp,#goodsOrder form,#goodsOrder #optionPrice{width:100% !important;max-width:100% !important;margin:0 !important;padding:0 !important;box-sizing:border-box !important;float:none !important}",
    "#goodsOrder #optionDiv{display:flex !important;flex-direction:column !important;gap:16px !important;width:100% !important;margin:0 !important;padding:0 8px !important;box-sizing:border-box !important;list-style:none !important}",
    "#goodsOrder #optionDiv .clearfix{display:flex !important;flex-direction:column !important;align-items:stretch !important;gap:8px !important;width:100% !important;margin:0 !important;padding:0 !important;box-sizing:border-box !important}",
    "#goodsOrder #optionDiv .clearfix::after{display:none !important;content:none !important}",
    "#goodsOrder .goodsText{float:none !important;width:100% !important;max-width:100% !important;min-width:0 !important;margin:0 !important;padding:0 !important;box-sizing:border-box !important}",
    "#goodsOrder .opBox>div{flex:1 1 auto !important;min-width:0 !important;max-width:100% !important;overflow:hidden !important;text-overflow:ellipsis !important}",
    "#goodsOrder .space,#payment>ul.clear{display:none !important}",
    "#goodsOrder li.cf{display:grid !important;grid-template-columns:minmax(0,1fr) auto !important;align-items:center !important;gap:8px !important;width:100% !important;margin:16px 0 0 !important;padding:0 8px !important;box-sizing:border-box !important;list-style:none !important}",
    "#goodsOrder li.cf .goodsTitle_op{grid-column:1/-1 !important;margin:0 !important}",
    "#goodsOrder input.add_price{width:100% !important;min-width:0 !important;height:44px !important;min-height:44px !important;margin:0 !important;box-sizing:border-box !important}",
    "#goodsOrder li.cf>.right{float:none !important;width:auto !important;margin:0 !important;padding:0 !important}",
    "#goodsOrder #optionResult{width:100% !important;margin:0 !important;padding:0 8px !important;box-sizing:border-box !important}",
    "#payment>ul{width:100% !important;margin:0 !important;padding:0 !important;box-sizing:border-box !important;list-style:none !important}",
    "#payment>ul:first-child{display:flex !important;align-items:center !important;justify-content:space-between !important;gap:16px !important}",
    "#payment .guide{margin:12px 0 !important;padding:0 !important;text-align:center !important;line-height:var(--tk-lh-body) !important;letter-spacing:var(--tk-ls-body) !important;font-size:var(--tk-fs-small) !important;color:var(--tk-sub) !important}",
    "#payment>ul:last-child{display:flex !important;flex-direction:column !important;gap:8px !important}",
    /* 5. 상세 본문 안내 */
    "#detailViews{font-family:var(--tk-font-body) !important;color:#171321 !important;letter-spacing:var(--tk-ls-body) !important;line-height:var(--tk-lh-body) !important}",
    "#detailViews .btn_open_btn{display:inline-flex !important;align-items:center !important;justify-content:center !important;box-sizing:border-box !important;min-height:44px !important;padding:10px 28px !important;background:var(--tk-grad) !important;color:#fff !important;border:1.5px solid transparent !important;border-radius:var(--tk-pill) !important;font-size:var(--tk-fs-body) !important;font-weight:700 !important;line-height:var(--tk-lh-single) !important;box-shadow:none !important;cursor:pointer !important;font-family:var(--tk-font-display) !important;letter-spacing:var(--tk-ls-display) !important}",
    "#detailViews>ul.tcenter{background:transparent !important;border:none !important;border-radius:0 !important;box-shadow:none !important;color:#ff2e93 !important;font-size:var(--tk-fs-small) !important;font-weight:700 !important;line-height:var(--tk-lh-loose) !important;letter-spacing:var(--tk-ls-body) !important}",
    "#detailViews>ul.tcenter a{color:#ff2e93 !important}",
    "#detailViews>ul.caution{background:transparent !important;border:none !important;border-radius:0 !important;box-shadow:none !important;color:#171321 !important;font-size:var(--tk-fs-body) !important;line-height:var(--tk-lh-body) !important;letter-spacing:var(--tk-ls-body) !important}",
    "#detailViews>ul.caution a{color:#171321 !important}",
    "#detailViews>ul.caution.orange,#detailViews>ul.caution.orange a{color:#ff2e93 !important}",
    /* 6. 문의·후기 표 */
    "#cont_qna,#cont_after{font-family:var(--tk-font-body) !important;color:#171321 !important;letter-spacing:var(--tk-ls-body) !important;line-height:var(--tk-lh-body) !important}",
    "#cont_qna .s_title,#cont_after .s_title{color:#171321 !important;font-size:var(--tk-fs-title) !important;line-height:var(--tk-lh-title) !important;font-weight:800 !important;letter-spacing:var(--tk-ls-display) !important;font-family:var(--tk-font-display) !important}",
    "#cont_qna .sBtn1{display:inline-flex !important;align-items:center !important;justify-content:center !important;box-sizing:border-box !important;min-height:44px !important;padding:10px 20px !important;background:var(--tk-grad) !important;color:#fff !important;border:1.5px solid transparent !important;border-radius:var(--tk-pill) !important;font-size:var(--tk-fs-body) !important;font-weight:700 !important;line-height:var(--tk-lh-single) !important;box-shadow:none !important;cursor:pointer !important;font-family:var(--tk-font-display) !important;letter-spacing:var(--tk-ls-display) !important}",
    "#cont_qna .answer_per{background:#fff !important;color:var(--tk-body) !important;border:var(--tk-border) !important;border-radius:var(--tk-pill) !important;padding:8px 16px !important;font-size:var(--tk-fs-small) !important;font-weight:700 !important;box-shadow:var(--tk-shadow) !important;font-family:var(--tk-font-display) !important;letter-spacing:var(--tk-ls-display) !important;line-height:var(--tk-lh-single) !important}",
    "#cont_qna table,#cont_after table{background:#fff !important;border:var(--tk-border) !important;border-radius:var(--tk-radius) !important;box-shadow:var(--tk-shadow) !important;border-collapse:separate !important;border-spacing:0 !important;overflow:hidden !important;font-size:var(--tk-fs-body) !important;line-height:var(--tk-lh-body) !important;letter-spacing:var(--tk-ls-body) !important}",
    "#cont_qna .listTh,#cont_after .listTh{background:var(--tk-dark) !important;color:#fff !important;border-color:rgba(255,255,255,.14) !important;font-size:var(--tk-fs-small) !important;font-weight:700 !important;line-height:var(--tk-lh-body) !important;padding:10px 8px !important;letter-spacing:var(--tk-ls-body) !important}",
    "#cont_qna td,#cont_after td{background:#fff !important;color:#171321 !important;border-color:#eee6f2 !important;font-size:var(--tk-fs-body) !important;line-height:var(--tk-lh-body) !important;padding:10px 8px !important;letter-spacing:var(--tk-ls-body) !important}",
    "#cont_qna tr:hover td,#cont_after tr:hover td{background:#fff7fa !important}",
    "#cont_qna a,#cont_after a{color:#ff2e93 !important}",
    "#paging2,#paging3{display:flex !important;flex-wrap:wrap !important;align-items:center !important;justify-content:center !important;gap:6px !important;text-align:center !important;margin:16px 0 0 !important;font-family:var(--tk-font-body) !important}",
    "#paging2 ul,#paging3 ul,#paging2 li,#paging3 li,#paging2 span:has(>a),#paging3 span:has(>a),#paging2 b:has(>a),#paging3 b:has(>a){display:contents !important;margin:0 !important;padding:0 !important;border:none !important;background:none !important;box-shadow:none !important;list-style:none !important}",
    "#paging2 span:empty,#paging3 span:empty{display:none !important}",
    "#paging2 a,#paging3 a,#paging2 b:not(:has(a)),#paging3 b:not(:has(a)),#paging2 span.on:not(:has(a)),#paging3 span.on:not(:has(a)){display:inline-flex !important;align-items:center !important;justify-content:center !important;box-sizing:border-box !important;width:36px !important;height:36px !important;min-width:36px !important;min-height:36px !important;padding:0 !important;margin:0 !important;flex:0 0 36px !important;background:#fff !important;color:#171321 !important;border:var(--tk-border) !important;border-radius:50% !important;font-size:var(--tk-fs-small) !important;font-weight:700 !important;line-height:1 !important;text-decoration:none !important;box-shadow:var(--tk-shadow) !important;font-family:var(--tk-font-display) !important;letter-spacing:var(--tk-ls-display) !important}",
    "#paging2 a span,#paging3 a span,#paging2 a b,#paging3 a b,#paging2 a span.on,#paging3 a span.on{display:inline !important;width:auto !important;height:auto !important;min-width:0 !important;min-height:0 !important;padding:0 !important;margin:0 !important;border:none !important;border-radius:0 !important;background:none !important;box-shadow:none !important;color:inherit !important;font:inherit !important}",
    "#paging2 a.on,#paging3 a.on,#paging2 li.on a,#paging3 li.on a,#paging2 li.on a:hover,#paging3 li.on a:hover,#paging2 b:not(:has(a)),#paging3 b:not(:has(a)),#paging2 span.on:not(:has(a)),#paging3 span.on:not(:has(a)){background:var(--tk-grad) !important;color:#fff !important;border-color:transparent !important}",
    "#paging2 a:not(.on):hover,#paging3 a:not(.on):hover{background:#fff0f4 !important;color:#ff2e93 !important}",
    "#paging2 a img,#paging3 a img{display:block !important;max-width:14px !important;max-height:14px !important;width:auto !important;height:auto !important;filter:brightness(0) !important;opacity:.6 !important}",
    /* 7. 팝업 */
    ".confirm_box,#qna_alert .center_box{background:#fff !important;border:var(--tk-border) !important;border-radius:var(--tk-radius) !important;box-shadow:var(--tk-shadow-dark) !important;color:#171321 !important;font-family:var(--tk-font-body) !important;font-size:var(--tk-fs-body) !important;line-height:var(--tk-lh-body) !important;letter-spacing:var(--tk-ls-body) !important;padding:20px !important;box-sizing:border-box !important}",
    ".confirm_box .btn1,#qna_alert .btn1{display:inline-flex !important;align-items:center !important;justify-content:center !important;min-height:44px !important;padding:10px 24px !important;background:var(--tk-grad) !important;color:#fff !important;border:1.5px solid transparent !important;border-radius:var(--tk-pill) !important;font-size:var(--tk-fs-body) !important;font-weight:700 !important;line-height:var(--tk-lh-single) !important;box-shadow:none !important;cursor:pointer !important;font-family:var(--tk-font-display) !important;letter-spacing:var(--tk-ls-display) !important}",
    ".confirm_box .btn4{display:inline-flex !important;align-items:center !important;justify-content:center !important;min-height:44px !important;padding:10px 24px !important;background:#fff !important;color:#171321 !important;border:var(--tk-border) !important;border-radius:var(--tk-pill) !important;font-size:var(--tk-fs-body) !important;font-weight:700 !important;line-height:var(--tk-lh-single) !important;box-shadow:var(--tk-shadow) !important;cursor:pointer !important;font-family:var(--tk-font-display) !important;letter-spacing:var(--tk-ls-display) !important}"
  ].join("\n");
  try{
    var st=document.getElementById('tokiya-artmug-theme');
    if(!st){ st=document.createElement("style"); st.id="tokiya-artmug-theme"; (document.head||document.documentElement).appendChild(st); }
    st.textContent=CSS;
  }catch(e){}
})();

/* TOKIYA iframe 연동: 높이 자동 조절, 부모 화면 위치 전달, 앵커 스크롤, 모달 스크롤 잠금.
   하단바 도킹은 부모가 보내는 뷰포트 위치로 자식이 계산하므로 이 연동이 없으면 도킹이 깨진다. */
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
