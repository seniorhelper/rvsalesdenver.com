/* Demo player, phone clicks and the offer form (Lead Net). */
(function(){"use strict";
var LEAD="https://clients.eyetoad.com/lead/send.php",SITE=location.hostname.replace(/^www\./,""),t0=Date.now(),real=false;
function $(s,r){return (r||document).querySelector(s)}function $$(s){return [].slice.call(document.querySelectorAll(s))}
function ev(n,p){try{gtag("event",n,p||{})}catch(e){}}
["pointerdown","keydown","touchstart"].forEach(function(n){addEventListener(n,function(){real=true},{once:true,passive:true})});
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('a[href^="tel:"]');if(a)ev("phone_click",{page:SITE})});
var H=$(".hero"),B=$$("button.st"),P=$("#pp"),n=0,on=false,timer,seen=true;
function show(i){n=(i+4)%4;H.dataset.step=n;B.forEach(function(b,k){if(k===n)b.setAttribute("aria-current","step");else b.removeAttribute("aria-current")})}
function tick(){clearTimeout(timer);if(on&&seen&&!document.hidden)timer=setTimeout(function(){show(n+1);tick()},n===3?5600:4300)}
function play(v){on=v;P.textContent=v?"Pause demo":"Play demo";H.classList.toggle("paused",!v);tick()}
P.addEventListener("click",function(){play(!on)});
B.forEach(function(b,i){b.addEventListener("click",function(){play(false);show(i);ev("demo_step",{step:i+1,page:SITE})})});
document.addEventListener("visibilitychange",tick);
if("IntersectionObserver" in window)new IntersectionObserver(function(x){seen=x[0].isIntersecting;tick()}).observe(H);
var still=matchMedia("(prefers-reduced-motion: reduce)").matches;show(still?3:0);play(!still);
var f=$("form[data-lead]");
function send(){var d=new FormData(f);d.delete("_honey");d.append("site",SITE);d.append("page",location.pathname.slice(0,300));d.append("_t",String(t0));d.append("lead_device",innerWidth<760?"phone":"desktop");
 try{var q=new URLSearchParams(location.search);["utm_source","utm_medium","utm_campaign","gclid"].forEach(function(k){var v=q.get(k);if(v)d.append("lead_"+k,v.slice(0,120))});if(document.referrer&&document.referrer.indexOf(location.host)<0)d.append("lead_referrer",document.referrer.slice(0,200))}catch(e){}
 function post(){return fetch(LEAD,{method:"POST",body:d,headers:{Accept:"application/json"},credentials:"omit",referrerPolicy:"strict-origin-when-cross-origin"}).then(function(r){return r.json().catch(function(){return {}}).then(function(j){if(r.ok&&j.ok===true)return true;throw new Error("lead "+r.status)})})}
 return post().catch(function(){return new Promise(function(r){setTimeout(r,1200)}).then(post)})}
f.addEventListener("submit",function(e){e.preventDefault();var er=$(".err",f),b=$("[type=submit]",f);er.textContent="";
 if(!f.reportValidity())return;
 if(f.elements.Phone.value.replace(/\D/g,"").length<10){er.textContent="Please enter a 10-digit phone number so we can call you back.";f.elements.Phone.focus();return}
 function done(t){if(t)ev("generate_lead",{form_id:"offer",page:SITE});var d=document.createElement("div");d.className="ok-box";d.tabIndex=-1;d.setAttribute("role","status");d.innerHTML='<h2>Got it. Thank you.</h2><p>A real person at Eye To Ad Media will read this and call you back. In a hurry? Call <a href="tel:+18004818638">1-800-481-8638</a>.</p>';f.replaceWith(d);d.focus()}
 if(f.elements._honey.value){done(false);return}
 if(!real||Date.now()-t0<3000){er.textContent="That was quick. Please wait a moment and press send again.";return}
 b.disabled=true;var l=b.textContent;b.textContent="Sending…";
 send().then(function(){done(true)}).catch(function(){b.disabled=false;b.textContent=l;er.innerHTML='Sorry, that did not send. Please try again or call <a href="tel:+18004818638">1-800-481-8638</a>.'})});
})();
