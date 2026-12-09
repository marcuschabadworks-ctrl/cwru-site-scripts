if (document.location.href.indexOf('4970020') > -1) {
  function initPhoneRequired() {
    const phone = document.getElementById('phone');
    const form = document.getElementById('js-donate-form');
    if (!phone || !form) return false;
    if (form.dataset.phoneReq) return true; // already done

    form.dataset.phoneReq = 'true';
    phone.setAttribute('required', '');
    phone.setAttribute('aria-required', 'true');

    const label = document.querySelector('label[for="phone"]');
    if (label && !label.querySelector('.req')) {
      label.insertAdjacentHTML('beforeend', '<span class="req">*</span>');
    }

    const wrapper = phone.closest('.field-wrapper');
    let err = wrapper.querySelector('div.error');
    if (!err) {
      err = document.createElement('div');
      err.className = 'error';
      err.textContent = 'This field is required.';
      wrapper.appendChild(err);
    }

    function check(e) {
      if (!phone.value.trim()) {
        e.preventDefault();
        e.stopImmediatePropagation();
        wrapper.classList.add('has-error');
        phone.scrollIntoView({ behavior: 'smooth', block: 'center' });
        phone.focus();
        return false;
      }

      wrapper.classList.remove('has-error');
    }

    const btn = form.querySelector('.js-donate-button');
    if (btn) {
      btn.addEventListener('click', check, true);
    }
    form.addEventListener('submit', check, true);

    phone.addEventListener('input', function () {
      if (phone.value.trim()) {
        wrapper.classList.remove('has-error');
      }
    });

    return true;
  }

  function startPhoneWatcher() {
    if (initPhoneRequired()) return;

    // Watch for the form appearing or being re-rendered
    const obs = new MutationObserver(function () {
      initPhoneRequired();
    });
    obs.observe(document.documentElement, { childList: true, subtree: true });

    // Fallback: keep checking for up to 15 seconds
    let tries = 0;
    const timer = setInterval(function () {
      const phone = document.getElementById('phone');
      const needsFix = phone && !phone.hasAttribute('required');

      if (needsFix) {
        const form = document.getElementById('js-donate-form');
        if (form) {
          delete form.dataset.phoneReq;
        }
        initPhoneRequired();
      }

      if (++tries > 30) {
        clearInterval(timer);
      }
    }, 500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startPhoneWatcher);
  } else {
    startPhoneWatcher();
  }
}

(function () {
  function init() {
    // 1. Define your list of target page IDs
    var targetPages = [
      '6915892',
      '6915894',
      '6915896',
    ];

    // 2. Check if the current URL contains ANY of those IDs
    var currentUrl = window.location.href;
    var isTargetPage = targetPages.some(function (pageId) {
      return currentUrl.includes(pageId);
    });

    if (!isTargetPage) return;

    // 3. Inject the main GTM script into <head>
    (function (w, d, s, l, i) {
      w[l] = w[l] || [];
      w[l].push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
      var j = d.createElement(s), dl = l != 'dataLayer' ? '&l=' + l : '';
      j.async = true;
      j.src = 'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
      d.head.appendChild(j);
    })(window, document, 'script', 'dataLayer', 'GTM-NRJ568J4');

    // 4. Inject the <noscript> iframe into <body>
    // (runs immediately here — no nested DOMContentLoaded needed,
    // since this whole init() already only runs once the DOM is ready)
    var ns = document.createElement('noscript');
    var iframe = document.createElement('iframe');
    iframe.src = 'https://www.googletagmanager.com/ns.html?id=GTM-NRJ568J4';
    iframe.height = '0';
    iframe.width = '0';
    iframe.style.display = 'none';
    iframe.style.visibility = 'hidden';
    ns.appendChild(iframe);
    document.body.insertBefore(ns, document.body.firstChild);

    // 5. Inject page-specific CSS
    var style = document.createElement('style');
    style.innerHTML = `
        .cco_templateless_page #chabad_main_content {
            background: url('https://chabadatcase.com/media/images/1322/nrrc13229393.png') !important;
            background-size: cover !important;
            background-position: bottom !important;
        }
        .footer, .footer a {
            background-color: #739469 !important;
            color: white !important;
        }

        /* Hide the template's default generated header image */
        .chabad_header img.header-bg-img {
            display: none !important;
        }

        /* Apply your custom header background */
        #chabad_head .chabad_header {
            background-image: url('https://chabadatcase.com/media/images/1381/YdQt13812559.png') !important;
            background-repeat: no-repeat !important;
            background-size: cover !important;
            background-position: 46% center !important;
            background-color: #ede3d4 !important;
            height: clamp(360px, 32vw, 525px) !important;
        }

        .cco_templateless_page .chabad_header, .chabad_header {
            background-blend-mode: normal !important;
        }
        .chabad_header div {
            visibility: hidden;
        }
        div.chabad_left_column {
            background: transparent;
        }
        .large_banner, .sPromo-wrap {
            border: 2px solid #739469;
        }
        .large_banner .bannerCta button {
            background: #739469;
            border: 3px solid #739469;
        }
        .large_banner .big {
            color: #739469;
            font-weight: bold;
        }
        .large_banner .wrapper-message {
            margin-block: 1.5em !important;
        }
        .sPromo-wrap .caption {
            color: black !important;
        }
        .sPromo-wrap img {
            border: 0px !important;
        }
        .custom_message .message {
            color: black !important;
        }
        .custom_message .title {
            color: #739469 !important;
        }
        .custom_message .read-more_link a {
            color: #739469 !important;
            border: 3px solid #739469 !important;
        }
        .custom_message .read-more_link a:hover {
            background: #739469 !important;
            color: white !important;
        }
        .prepResource-title, .co_calendar_head div, .features_title {
            font-size: 25pt !important;
            color: #739469 !important;
        }
        .prep-title, .feature_caption a {
            color: #739469 !important;
        }
        .zmanim .zman-1, .zmanim .zman-2 {
            border-radius: 10px !important;
            background: #739469 !important;
            margin: 5px 0px !important;
        }
        #co_calendar div.co_calendar_body .item.item.first,
        #co_calendar div.co_calendar_body .item:nth-child(3),
        #co_calendar div.co_calendar_body .item:nth-child(6),
        #co_calendar div.co_calendar_body .item:nth-child(8) {
            background: #739469;
        }
        #co_calendar div.co_calendar_body .item:nth-child(2),
        #co_calendar div.co_calendar_body .item:nth-child(4),
        #co_calendar div.co_calendar_body .item:nth-child(5),
        #co_calendar div.co_calendar_body .item:nth-child(7) {
            background: #90b0c0;
        }
        .footer, .footer a {
            background: #739469;
            color: white !important;
        }
        .cco_templateless_template a,
        .div#chabad_head .chabad_navigator_bar,
        #menu .item,
        #navigation,
        #menu a {
            background: #739469 !important;
        }
        #menu a {
            color: white !important;
            border: 0px !important;
        }
        .selected a {
            text-decoration: underline !important;
        }
        #menu .item {
            color: transparent !important;
        }
        .titleIcon img {
            width: 125px !important;
            display: none !important;
        }
        .co_calendar_head:before,
        .pesach-resources .titleIcon {
            display: none !important;
        }
        div#chabad_body_content {
            background: transparent !important;
        }
        .co_calendar_text {
            background-color: transparent !important;
        }

        /* Icons */
        .content-area-parent > .custom_message .title:before {
            content: '';
            background: url('https://chabadatcase.com/media/images/1322/OQPn13229455.png');
            display: block;
            width: 75px;
            height: 75px;
            background-size: contain;
            filter: contrast(94%);
            margin: 0 auto;
        }
        .content-area-parent > .custom_message.appeal .title:before {
            display: none;
        }
        #co_calendar:before {
            content: '';
            background: url('https://chabadatcase.com/media/images/1322/lcAX13229456.png');
            display: block;
            width: 75px;
            height: 75px;
            background-size: contain;
            filter: contrast(94%);
            margin: 0 auto;
        }
        .latest_features .features_title.titleIcon:before {
            content: '';
            background: url('https://chabadatcase.com/media/images/1322/VHCb13229457.png');
            display: block;
            width: 75px;
            height: 75px;
            background-size: contain;
            filter: contrast(94%);
            margin: 0 auto;
        }

        @media all and (max-width: 500px) {
            .chabad_header {
                height: auto !important;
            }
            .headerTitle { display: none; }
            .body.section_root .bh { right: 25px !important; color: white !important; }
        }
    `;
    document.head.appendChild(style);
  }

  // Run now if the DOM is already ready, otherwise wait for it.
  // This also fixes the case where the header snippet itself gets
  // injected onto the page AFTER DOMContentLoaded has already fired.
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();



if (document.location.href.indexOf('7291715') > -1) {

const style = document.createElement('style');
style.innerHTML = `

/* FIRST ICON */
.content-area-parent > .custom_message .title:before {
    content:'';
    background:url('https://chabadatcase.com/media/images/1363/pEqU13630156.png');
    display:block;
    width:75px;
    height:75px;
    background-size:contain;
    margin:0 auto;
}

/* HIDE ICON FOR APPEAL MESSAGES */
.content-area-parent > .custom_message.appeal .title:before {
    display:none;
}

/* CALENDAR ICON */
.content-area-parent > .zmanim .prepResource-title:before {
    content:'';
    background:url('https://chabadatcase.com/media/images/1363/hUYd13630137.png');
    display:block;
    width:75px;
    height:75px;
    background-size:contain;
    margin:0 auto;
}

/* LATEST FEATURES ICON */
.latest_features .features_title.titleIcon:before {
    content:'';
    background:url('https://chabadatcase.com/media/images/1363/zQXe13630135.png');
    display:block;
    width:75px;
    height:75px;
    background-size:contain;
    margin:0 auto;
}

`;
document.head.appendChild(style);

}



(function() {
    // 1. Define the list of IDs
    const targetIds = ['7291715', '7292023', '7292304', '7292422', '7298682'];
    
    // 2. Check if the URL contains any of those IDs
    const matchesId = targetIds.some(id => document.location.href.indexOf(id) > -1);

    if (matchesId) {
        const style = document.createElement('style');
        style.innerHTML = `

        /* MAIN BACKGROUND */
        .cco_templateless_page #chabad_main_content {
            background:url('https://chabadatcase.com/media/images/1363/NSbf13630330.png') !important;
            background-size:cover !important;
            background-position:bottom !important;
        }

        #chabad_header, .chabad_header, #chabad_head, .chabad_header_bg, .chabad_header_image {
            background: url('https://chabadatcase.com/media/images/1363/wYSO13630147.png') no-repeat center center !important;
            background-size: 100% 100% !important;
        }

        .cco_templateless_page .chabad_header, .chabad_header {
            background-blend-mode: normal !important;
        }

        .chabad_header div { visibility:hidden; }
        div.chabad_left_column { background:transparent; }

        /* BANNERS */
        .large_banner, .sPromo-wrap { border:2px solid #b46cbe; }
        .large_banner .bannerCta button { background:linear-gradient(to right, #e88d8b 0%, #cc6a9b 50%, #8d6ebc 100%) ;  color: #050a1f; border: none;}
        .large_banner .big { color:#ffffff; font-weight:bold; }
        .large_banner .wrapper-message { margin-block:1.5em !important; color: #ffffff;}
        .large_banner .textWrapper {background:rgba(0,0,0,.5);}

        .sPromo-wrap .caption { color:#ffffff !important; background:rgba(0,0,0,.5); font-weight:bold; }
        .sPromo-wrap img { border:0px !important; }

        /* CUSTOM MESSAGE */
        .custom_message .message { color:black !important; }
        .custom_message .title { background: linear-gradient(to right, #e88d8b 0%, #cc6a9b 50%, #8d6ebc 100%) !important; -webkit-background-clip: text !important; background-clip: text !important; color: transparent !important; display: inline-block; }
        .custom_message .read-more_link a { color: #050a1f !important; text-decoration: none; display: inline-block; padding: 8px 20px; font-weight: bold; border: 3px solid; border-image-source: linear-gradient(to right, #e88d8b 0%, #cc6a9b 50%, #8d6ebc 100%) !important; border-image-slice: 1 !important;}
        .custom_message .read-more_link a:hover { background:linear-gradient(to right, #e88d8b 0%, #cc6a9b 50%, #8d6ebc 100%) !important; color:#050a1f !important; }

        /* TITLES */
        .prepResource-title, .co_calendar_head div, .features_title { font-size:25pt !important; background: linear-gradient(to right, #e88d8b 0%, #cc6a9b 50%, #8d6ebc 100%) !important; -webkit-background-clip: text !important; background-clip: text !important; color: transparent !important; display: inline-block; 
        }
        .prep-title, .feature_caption a { color:black !important; }

        .article-header__title  {
            background: linear-gradient(to right, #e88d8b 0%, #cc6a9b 50%, #8d6ebc 100%) !important; -webkit-background-clip: text !important; background-clip: text !important; color: transparent !important; display: inline-block;
        }

        /* ZMANIM */
        .zman-1, .zman-2 {
            background: #b46cbe !important;
            border-radius: 10px !important;
            margin: 5px 0 !important;
            padding: 10px;
        }

         .zman-1 .zman-icon:first-of-type { display: flex; align-items: center; justify-content: center; width: 80px; height: 80px; background-image: url("https://chabadatcase.com/media/images/1363/wZwa13630140.png"); background-size: contain; background-repeat: no-repeat; background-position: center;
}

        .zman-1 .zman-icon:first-of-type img { display: none !important; }

        .zman-1 .zman-icon:last-of-type { display: none !important; }

        .zman-1 *, .zman-2 * { color: #000000 !important; }

        /* CALENDAR BODY - Combined selectors for efficiency */
        #co_calendar div.co_calendar_body .item.item.first,
        #co_calendar div.co_calendar_body .item:nth-child(3),
        #co_calendar div.co_calendar_body .item:nth-child(6),
        #co_calendar div.co_calendar_body .item:nth-child(8) { background:#b46cbe; }

        #co_calendar div.co_calendar_body .item:nth-child(2),
        #co_calendar div.co_calendar_body .item:nth-child(4),
        #co_calendar div.co_calendar_body .item:nth-child(5),
        #co_calendar div.co_calendar_body .item:nth-child(7) { background:#f5d1e1; }

        /* FOOTER */
        .footer, .footer a { background:#b46cbe; color:black!important; }

        /* MENU */
        .cco_templateless_template a, #chabad_head .chabad_navigator_bar, #menu .item, #navigation, #menu a {
            background:#b46cbe !important;
        }
        #menu a { color:black !important; border:0px !important; }
        .selected a { text-decoration:underline !important; }
        #menu .item { color:transparent !important; }

        /* UI CLEANUP */
        .titleIcon img, .co_calendar_head:before, .pesach-resources .titleIcon { 
            display:none !important; 
        }
        div#chabad_body_content { background:transparent !important; }

        /* MOBILE */
@media all and (max-width: 500px) {
    .chabad_header {
        height: auto !important;
    }
    .headerTitle { display: none; }
    .body.section_root .bh { right: 25px !important; color: white !important; }
}

        /* CALENDAR TEXT */
        .co_calendar_gradient .co_date, .co_calendar_gradient .co_title_calendar, .co_calendar_gradient .co_text_calendar, .co_calendar_gradient a {
            color: black !important;
        }
        `;
        document.head.appendChild(style);
    }
})(); // <--- Added the missing call here



if ( document.location.href.indexOf('7256156') > -1) {
const style = document.createElement('style');
style.innerHTML = `
.cco_templateless_page #chabad_main_content{
background:url('https://chabadatcase.com/media/images/1358/fEmo13584956.png') !important;
background-size:cover !important;
background-position:bottom !important;
}
.chabad_header{
background:url('https://chabadatcase.com/media/images/1358/PGmH13584950.png');
background-size:100% 100%;
background-repeat:no-repeat;
background-color:#004aad;
}
.cco_templateless_page .chabad_header, .chabad_header{
background-blend-mode: normal !important;
}
.chabad_header div{
visibility:hidden;
}
div.chabad_left_column{
background:transparent;
}
.large_banner, .sPromo-wrap{
border:2px solid #004aad;
}
.large_banner .bannerCta button{
background:#004aad;
border:3px solid #004aad;
}
.large_banner .big{
color:#004aad;
font-weight:bold;
}
.large_banner .wrapper-message{
margin-block:1.5em !important;
}
.sPromo-wrap .caption{
color:black !important;
}
.sPromo-wrap img{
border:0px !important;
}
.custom_message .message{
color:black !important;
}
.custom_message .title{
color:#004aad !important;
}
.custom_message .read-more_link a{
color:#004aad !important;
border:3px solid #004aad !important;
}
.custom_message .read-more_link a:hover{
background:#004aad !important;
color:white !important;
}
.prepResource-title, .co_calendar_head div, .features_title{
font-size:25pt !important;
color:#004aad !important;
}
.prep-title, .feature_caption a{
color:#004aad !important;
}
.zmanim .zman-1, .zmanim .zman-2{
border-radius:10px !important;
background:#004aad !important;
margin:5px 0px !important;
}
#co_calendar div.co_calendar_body .item.item.first, #co_calendar div.co_calendar_body .item:nth-child(3), #co_calendar div.co_calendar_body .item:nth-child(6), #co_calendar div.co_calendar_body .item:nth-child(8){
background:#004aad;
}
#co_calendar div.co_calendar_body .item:nth-child(2), #co_calendar div.co_calendar_body .item:nth-child(4), #co_calendar div.co_calendar_body .item:nth-child(5), #co_calendar div.co_calendar_body .item:nth-child(7){
background:#afe0ff;
}
.footer, .footer a{
background:#004aad;
color:white !important;
}
.cco_templateless_template a, div#chabad_head .chabad_navigator_bar, #menu .item, #navigation, #menu a{
background:#004aad !important;
}
#menu a{
color:white !important;
border:0px !important;
}
.selected a{
text-decoration:underline !important;
}
#menu .item{
color:transparent !important;
}
.titleIcon img{
width:125px !important;
}
.co_calendar_head:before, .pesach-resources .titleIcon{
display:none !important;
}
div#chabad_body_content{
background:transparent !important;
}
@media all and (max-width:500px){
.chabad_header{
height:200px !important;
}
.headerTitle{
display:none;
}
.body.section_root .bh{
right: 25px !important;
color: white !important;
}
}
.co_calendar_text{
background-color:transparent !important;
}
.titleIcon img {
display:none !important;
}

`;
document.head.appendChild(style);
}


if (document.location.href.indexOf('7256156') > -1) {
  const style = document.createElement('style');
  style.innerHTML = `
    /* Fixed typo: "areustom" to "custom" */
    .title.titleIcon:before {
      content: '';
      background: url('https://jewishruralaz.org/media/images/1356/QwDS13563974.png');
      display: block;
      width: 75px;
      height: 75px;
      background-size: contain;
      margin: 0 auto;
    }
    
    /* Fixed fragmented selector: "a-parent" to ".content-area-parent" (assuming intent) */
    .content-area-parent > .custom_message.appeal .title:before {
      display: none;
    }

    #co_calendar:before {
      content: '';
      background: url('https://jewishruralaz.org/media/images/1356/xtug13563971.png');
      display: block;
      width: 75px;
      height: 75px;
      background-size: contain;
      margin: 0 auto;
    }

    .latest_features .features_title.titleIcon:before {
      content: '';
      background: url('https://jewishruralaz.org/media/images/1356/HxmZ13563968.png');
      display: block;
      width: 75px;
      height: 75px;
      background-size: contain;
      margin: 0 auto;
    }
  `;
  document.head.appendChild(style);
}



(function () {
  function run() {
    if (location.href.indexOf('6915894') > -1 || location.href.indexOf('6915896') > -1) {
      var el = document.querySelector('.master-content-wrapper');
      if (el) el.remove();
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();

