// Opens a YouTube link in the YouTube app when possible, otherwise on the web.
// No cookies, no analytics, no data collection.
// The page sets <html data-yt="www.youtube.com/..."> (without https://).
(function(){
 var PATH=document.documentElement.getAttribute('data-yt');
 var WEB='https://'+PATH;
 var ANDROID='intent://'+PATH+'#Intent;scheme=https;package=com.google.android.youtube;S.browser_fallback_url='+encodeURIComponent(WEB)+';end';
 var IOS_APP='youtube://'+PATH;
 var ua=navigator.userAgent||'';
 var isAndroid=/Android/i.test(ua);
 var isIOS=/iPhone|iPad|iPod/i.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 var inApp=/Instagram|FBAN|FBAV|FB_IAB|TikTok|musical_ly|Bytedance|Snapchat|LinkedInApp|Line\//i.test(ua);
 var btn=document.getElementById('open');
 var alt=document.getElementById('alt');
 var hint=document.getElementById('hint');
 btn.href=WEB; alt.href=WEB;

 // Computers: straight to YouTube.
 if(!isAndroid&&!isIOS){location.replace(WEB);return}

 // Android (Chrome, Instagram, TikTok, WhatsApp...): the system opens the app,
 // or the web page when the app is not installed. No error screens.
 if(isAndroid){
  btn.href=ANDROID;
  location.href=ANDROID;
  return;
 }

 // iPhone / iPad in Safari or Chrome: a tap on a youtube.com link opens the app
 // by itself (Universal Link) and the web page when the app is missing, so no
 // "cannot open page" error. Scripts are not allowed to do this without a tap.
 if(!inApp){
  document.body.className+=' ios';
  return;
 }

 // iPhone inside Instagram / TikTok / Facebook: their browser blocks Universal
 // Links, so try the app's own address once and fall back to the web page.
 var left=false;
 function gone(){left=true}
 document.addEventListener('visibilitychange',function(){if(document.hidden)gone()});
 window.addEventListener('pagehide',gone);
 function tryApp(){
  left=false;
  location.href=IOS_APP;
  setTimeout(function(){
   if(left||document.hidden)return;
   hint.className='hint on';
   location.href=WEB;
  },1500);
 }
 btn.href=IOS_APP;
 btn.addEventListener('click',function(e){e.preventDefault();tryApp()});
 tryApp();
})();
