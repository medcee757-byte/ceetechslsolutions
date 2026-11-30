/* CeeTech Solutions - single-page site. Edit the CONFIG and DATA blocks to change content. */
var CONFIG = {
  // "/" works with Netlify Forms. For Formspree use e.g. "https://formspree.io/f/xxxxxxx".
  formEndpoint: '/',
  whatsapp: '23278045406'
};
var D = {
  svc: [
    {id:'ict',n:'ICT Solutions',d:'Reliable technology support so your people, devices and network keep working.',items:['Computer repairs and maintenance','Networking and Wi-Fi setup','CCTV installation and support','Software installation and system configuration','Technical support and IT consulting']},
    {id:'multimedia',n:'Multimedia Solutions',d:'Design, photo and video work that makes your organization look and sound professional.',items:['Graphic design and branding','Photography and videography','Video editing and production','Digital content creation','Promotional and social media materials']},
    {id:'printing',n:'Printing Services',d:'Professional printed materials, from everyday stationery to event and promotional items.',items:['Business cards and stationery','Flyers, brochures and posters','Banners and promotional materials','Invitations and event materials','Branded business materials']}],
  prj: [ // add "img":"images/name.jpg" to show a real photo
    {t:'Office network setup',cat:'ict',d:'Planning and setup of a wired and wireless network for a small office.',x:'Placeholder: add scope, equipment and outcome.'},
    {t:'CCTV installation',cat:'ict',d:'Camera layout, installation and handover.',x:'Placeholder: add scope, equipment and outcome.'},
    {t:'Brand identity design',cat:'multimedia',d:'Logo and brand materials for a new organization.',x:'Placeholder: add deliverables and client-approved results.'},
    {t:'Event video',cat:'multimedia',d:'Filming and editing of an organization event.',x:'Placeholder: add deliverables and client-approved results.'},
    {t:'Business cards and stationery',cat:'printing',d:'Printed identity set for a small business.',x:'Placeholder: add materials, sizes and quantities.'},
    {t:'Event banners',cat:'printing',d:'Large-format banners for a public event.',x:'Placeholder: add materials, sizes and quantities.'}],
  why: [{t:'Quality',d:'Careful work that holds up.'},{t:'Technical expertise',d:'Practical ICT knowledge.'},{t:'Creativity',d:'Design that fits your brand.'},{t:'Customer support',d:'Clear answers before and after the job.'}],
  about: [
    {t:'Mission',d:'To provide dependable, accessible and innovative ICT, multimedia and printing solutions that help clients operate efficiently and communicate effectively.'},
    {t:'Vision',d:'To become a trusted technology and creative services company recognized for quality, innovation and professional service.'},
    {t:'Values',d:'Professionalism and integrity\nQuality and reliability\nCreativity and innovation\nCustomer satisfaction\nContinuous improvement'}],
  contact: [
    {t:'Telephone and WhatsApp',d:'+23278045406',url:'tel:+23278045406'},
    {t:'Email',d:'info.cee001@gmail.com',url:'mailto:info.cee001@gmail.com'},
    {t:'Location',d:'69D Off Hill Cut Road\nHill Station\nFreetown, Sierra Leone'}],
  soc: [ // paste full https:// profile links; empty ones are hidden
    {n:'Facebook',url:''},{n:'Instagram',url:''},{n:'WhatsApp',url:'https://wa.me/'+CONFIG.whatsapp},{n:'LinkedIn',url:''},{n:'YouTube',url:''},{n:'TikTok',url:''}]
};

var $ = function(s){return document.querySelector(s)}, M = $('#main'), CL = ['t','a','n'];
function esc(t){return String(t==null?'':t).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function sv(k){return D.svc.filter(function(s){return s.id===k})[0]}
function short(s){return s.n.replace(/ (Solutions|Services)$/,'')}
function ok(u){return /^(https?:|mailto:|tel:)/i.test(u||'')}
function im(x){return x.img?'<img class="cimg" src="'+esc(x.img)+'" alt="'+esc(x.t||x.n)+'" loading="lazy">':''}
function gcard(x){return '<article class="card">'+im(x)+'<h3>'+esc(x.t)+'</h3><p>'+(ok(x.url)?'<a href="'+esc(x.url)+'">'+esc(x.d)+'</a>':esc(x.d))+'</p></article>'}
function ggrid(c){return '<div class="g3">'+D[c].map(gcard).join('')+'</div>'}
function scard(s,i){return '<article class="card '+CL[i%3]+'">'+im(s)+'<h3>'+esc(s.n)+'</h3><p>'+esc(s.d)+'</p><ul>'+s.items.slice(0,3).map(function(t){return '<li>'+esc(t)+'</li>'}).join('')+'</ul><a class="btn sm" href="#'+s.id+'">View details</a> <a class="btn sm o" href="#quote" data-svc="'+s.id+'">Request quote</a></article>'}
function sgrid(){return '<div class="g3">'+D.svc.map(scard).join('')+'</div>'}
function pcards(f,q){var h=D.prj.map(function(p,i){return{p:p,i:i}}).filter(function(o){return(f==='all'||o.p.cat===f)&&(!q||(o.p.t+o.p.d).toLowerCase().indexOf(q)>-1)}).map(function(o){var p=o.p,s=sv(p.cat);return '<article class="card pcard" data-p="'+o.i+'" tabindex="0" role="button">'+(p.img?im(p):'<div class="ph">Project photo placeholder</div>')+'<span class="tag">'+esc(s?short(s):'Other')+'</span><h3>'+esc(p.t)+'</h3><p>'+esc(p.d)+'</p></article>'}).join('');return h||'<p>No projects match. Try another category or search term.</p>'}

var IC={facebook:'<path d="M24 12.07C24 5.44 18.63.07 12 .07S0 5.44 0 12.07c0 5.99 4.39 10.95 10.13 11.85v-8.39H7.08v-3.46h3.05V9.43c0-3.01 1.79-4.67 4.53-4.67 1.31 0 2.69.23 2.69.23v2.95h-1.52c-1.49 0-1.96.93-1.96 1.87v2.25h3.33l-.53 3.46h-2.8v8.39C19.61 23.02 24 18.06 24 12.07z"/>',instagram:'<path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.6-3.4a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z" fill-rule="evenodd"/>',whatsapp:'<path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.2 14.8l-.4-.2-2.6.7.7-2.5-.3-.4A8 8 0 0 1 12 4zM8.6 7.5c-.3 0-.7.1-1 .5-.4.4-1 1.1-1 2.6s1.1 3 1.3 3.2c.2.2 2.1 3.3 5.2 4.5 2.6 1 3.1.8 3.6.7.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.7-.4l-1.9-.9c-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-.3-.2-1.2-.4-2.3-1.4-.8-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.5-.6.3-.5c.1-.2 0-.4 0-.5l-.9-2.1c-.2-.5-.4-.5-.6-.5z" fill-rule="evenodd"/>',linkedin:'<path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6c.6-1.1 2-1.9 3.8-1.9 3.8 0 4.4 2.5 4.4 5.7V21h-4v-5.4c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21h-4z"/>',youtube:'<path d="M22.5 7.2a2.8 2.8 0 0 0-2-2C18.7 4.7 12 4.7 12 4.7s-6.7 0-8.5.5a2.8 2.8 0 0 0-2 2C1 9 1 12 1 12s0 3 .5 4.8a2.8 2.8 0 0 0 2 2c1.8.5 8.5.5 8.5.5s6.7 0 8.5-.5a2.8 2.8 0 0 0 2-2c.5-1.8.5-4.8.5-4.8s0-3-.5-4.8zM9.8 15.3V8.7l5.7 3.3z" fill-rule="evenodd"/>',tiktok:'<path d="M16.6 2h-3.2v13.3a2.8 2.8 0 1 1-2.8-2.8c.3 0 .6 0 .8.1V9.3a6 6 0 1 0 5.2 5.9V8.5c1.2.9 2.6 1.4 4 1.4V6.7c-2.3-.1-3.9-1.7-4-4.7z"/>'};
function soc(){var live=D.soc.filter(function(s){return ok(s.url)});document.querySelectorAll('[data-soc]').forEach(function(el){el.innerHTML=live.length?live.map(function(s){return '<a class="sl" href="'+esc(s.url)+'" target="_blank" rel="noopener noreferrer" aria-label="'+esc(s.n)+'" title="'+esc(s.n)+'"><svg viewBox="0 0 24 24" aria-hidden="true">'+(IC[s.n.toLowerCase()]||'')+'</svg></a>'}).join(''):'<span class="note">Contact us for updates.</span>'});$('#fsv').innerHTML=D.svc.map(function(s){return '<a href="#'+s.id+'">'+esc(s.n)+'</a>'}).join('')}
function reveal(){if(matchMedia('(prefers-reduced-motion:reduce)').matches||!window.IntersectionObserver)return;var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var t=e.target;io.unobserve(t);setTimeout(function(){t.classList.add('vis');setTimeout(function(){t.classList.remove('rv','vis')},800)},t.__d)})},{threshold:.12});M.querySelectorAll('.sec .card,.sec h2,.sec details').forEach(function(el){el.__d=Array.prototype.indexOf.call(el.parentNode.children,el)*90;el.classList.add('rv');io.observe(el)})}

var FAQ='<details><summary>What should I include in my request?</summary><p>Describe the problem or goal, quantities or locations, and any deadline. We will confirm details with you before quoting.</p></details><details><summary>Can I request more than one service?</summary><p>Yes. Choose several services in the quote request and we will quote them together.</p></details>';
function svcPage(k){var s=sv(k),i=D.svc.indexOf(s);return '<div class="sec pg"><div class="wrap"><p class="crumb"><a href="#services">Services</a> / '+esc(s.n)+'</p><h1>'+esc(s.n)+'</h1><p class="lead">'+esc(s.d)+'</p><div class="g3" style="margin:24px 0"><div class="card '+CL[i%3]+'"><h3>What we offer</h3><ul>'+s.items.map(function(t){return '<li>'+esc(t)+'</li>'}).join('')+'</ul></div></div><a class="btn" href="#quote" data-svc="'+k+'">Request '+esc(short(s))+' Quote</a><h2 style="margin-top:48px">Common questions</h2>'+FAQ+'<h2 style="margin-top:40px">Related projects</h2><div class="g3" id="pg">'+pcards(k,'')+'</div></div></div>'}
var V={
 home:function(){var f=D.prj.slice(0,3).map(function(p,i){return pcards('all','').split('</article>')[i]+'</article>'}).join('');
  return '<div class="hero"><svg class="circ" viewBox="0 0 400 300" fill="none" stroke="#087E83" stroke-width="2" aria-hidden="true"><path d="M20 40h120l30 30h90M20 110h80l40 40h160M60 200h100l30-30h150M120 260h90l30-30h120"/><g fill="#F2AE3D" stroke="none"><circle cx="260" cy="70" r="5"/><circle cx="300" cy="150" r="5"/><circle cx="340" cy="170" r="5"/><circle cx="330" cy="230" r="5"/></g></svg><div class="wrap" style="position:relative"><h1>Technology that powers your business.</h1><p>Professional ICT, multimedia and printing solutions for businesses, organizations and individuals.</p><div class="acts"><a class="btn" href="#quote">Request a Quote</a><a class="btn g" href="#services">Explore Our Services</a></div></div></div>'
  +'<div class="sec"><div class="wrap"><h2>Our services</h2>'+sgrid()+'</div></div>'
  +'<div class="sec band"><div class="wrap"><h2>About CeeTech</h2><p class="lead">CeeTech Solutions combines technical expertise, creative design and printing services to help clients reach their business and communication goals.</p><a class="btn o sm" href="#about">Read our profile</a></div></div>'
  +'<div class="sec"><div class="wrap"><h2>Featured portfolio</h2><div class="g3" id="pg">'+f+'</div><p><a href="#portfolio">See the full portfolio</a></p></div></div>'
  +'<div class="sec band"><div class="wrap"><h2>Why choose us</h2>'+ggrid('why')+'<div class="acts"><a class="btn" href="#quote">Request a Quote</a></div></div></div>'
  +'<div class="sec"><div class="wrap"><h2>Follow CeeTech</h2><p class="lead">Projects, updates and offers from our social channels.</p><div class="soc" data-soc></div></div></div>'},
 services:function(){return '<div class="sec pg"><div class="wrap"><h1>Services</h1><p class="lead">Choose a service area to see what is included, or go straight to a quote.</p><div style="margin-top:24px">'+sgrid()+'</div></div></div>'},
 about:function(){return '<div class="sec pg"><div class="wrap"><h1>About Us</h1><p class="lead">CeeTech Solutions is a technology and creative services business providing ICT support, multimedia production and professional printing to businesses, organizations and individuals.</p><div style="margin-top:24px">'+ggrid('about')+'</div></div></div>'},
 portfolio:function(){return '<div class="sec pg"><div class="wrap"><h1>Portfolio</h1><p class="lead">Select a project to see details.</p><div class="filters" id="fl"><button class="chip" aria-pressed="true" data-f="all">All</button>'+D.svc.map(function(s){return '<button class="chip" aria-pressed="false" data-f="'+s.id+'">'+esc(short(s))+'</button>'}).join('')+'<input id="ps" type="search" placeholder="Search projects" aria-label="Search projects" style="max-width:220px;margin-left:auto"></div><div class="g3" id="pg">'+pcards('all','')+'</div></div></div>'},
 contact:function(){return '<div class="sec pg"><div class="wrap"><h1>Contact</h1><p class="lead">Call, WhatsApp, email or send a quote request. We reply as soon as we can.</p><div style="margin:24px 0">'+ggrid('contact')+'</div><div class="acts"><a class="btn" href="#quote">Request a Quote</a><a class="btn o" href="https://wa.me/'+CONFIG.whatsapp+'" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></div><div class="card" style="max-width:520px;margin-top:28px"><h3>Social media</h3><div class="soc" data-soc></div></div></div></div>'},
 privacy:function(){return '<div class="sec pg"><div class="wrap" style="max-width:760px"><h1>Privacy Policy</h1><h3>What we collect</h3><p>When you request a quote we collect your name, phone number or email, the service you want, your project description and your preferred contact method.</p><h3>How we use it</h3><p>We use it only to reply to your enquiry and prepare a quotation.</p><h3>Storage and sharing</h3><p>Enquiries are delivered to our business email. We do not sell your information. Your in-progress form is kept only in your own browser until you send it.</p><h3>Your choices</h3><p>You can ask us to correct or delete your enquiry at any time using the contact details on this site.</p></div></div>'}
};

var BLANK={step:1,svc:[],items:[],time:'',name:'',contact:'',pref:'',desc:''}, Q=JSON.parse(JSON.stringify(BLANK));
try{var d0=JSON.parse(store('cq')||'null');if(d0)Q=d0}catch(e){}
function save(){store('cq',JSON.stringify(Q))}
function sumHTML(){return '<h3>Your request</h3><dl><dt>Services</dt><dd>'+(Q.svc.length?Q.svc.map(function(k){return esc(sv(k).n)}).join(', '):'Not chosen yet')+'</dd><dt>Needs</dt><dd>'+(Q.items.length?Q.items.map(esc).join(', '):'Not chosen yet')+'</dd><dt>Timeline</dt><dd>'+(esc(Q.time)||'Not chosen yet')+'</dd></dl>'}
function sel(id,arr,cur,ph){return '<select id="'+id+'">'+arr.map(function(o){return '<option value="'+o+'"'+(cur===o?' selected':'')+'>'+(o||ph)+'</option>'}).join('')+'</select>'}
function qHTML(){Q.svc=Q.svc.filter(sv);var s=Q.step,h='<div class="sec pg"><div class="wrap"><h1>Request a quote</h1><p class="lead">Three short steps. Your progress is kept in this browser.</p><div class="steps" aria-label="Step '+s+' of 3">'+[1,2,3].map(function(n){return '<span class="'+(n<=s?'on':'')+'"></span>'}).join('')+'</div><div class="qgrid"><div>';
 if(s===1)h+='<h2>Which services do you need?</h2>'+D.svc.map(function(x){return '<label class="opt"><input type="checkbox" name="svc" value="'+x.id+'"'+(Q.svc.indexOf(x.id)>-1?' checked':'')+'><span><b>'+esc(x.n)+'</b><br><span class="note">'+esc(x.d)+'</span></span></label>'}).join('')+'<div class="err" id="er"></div>';
 if(s===2){h+='<h2>What do you need?</h2>';Q.svc.forEach(function(k){var x=sv(k);h+='<h3 style="margin-top:18px">'+esc(x.n)+'</h3>'+x.items.map(function(t){return '<label class="opt"><input type="checkbox" name="it" value="'+esc(t)+'"'+(Q.items.indexOf(t)>-1?' checked':'')+'><span>'+esc(t)+'</span></label>'}).join('')});h+='<label class="f" for="tm">When do you need it?</label>'+sel('tm',['','As soon as possible','Within a month','Within three months','Just planning'],Q.time,'Choose a timeline')+'<div class="err" id="er"></div>'}
 if(s===3)h+='<h2>How can we reach you?</h2><label class="f" for="nm">Full name</label><input id="nm" autocomplete="name" value="'+esc(Q.name)+'"><div class="err" id="e1"></div><label class="f" for="ct">Phone number or email</label><input id="ct" value="'+esc(Q.contact)+'"><div class="err" id="e2"></div><label class="f" for="pf">Preferred contact method</label>'+sel('pf',['','Phone call','Email','WhatsApp'],Q.pref,'Choose a method')+'<div class="err" id="e3"></div><label class="f" for="ds">Project description</label><textarea id="ds" rows="5">'+esc(Q.desc)+'</textarea><div class="err" id="e4"></div><div class="hp" aria-hidden="true"><input id="hp" tabindex="-1" autocomplete="off"></div><label class="opt"><input type="checkbox" id="cs"><span>I agree to CeeTech using these details to reply to my enquiry. <a href="#privacy">Privacy Policy</a></span></label><div class="err" id="e5"></div>';
 return h+'<div class="acts">'+(s>1?'<button class="btn o" id="bk">Back</button>':'')+'<button class="btn" id="nx">'+(s<3?'Continue':'Send request')+'</button></div></div><aside class="sum" id="sm">'+sumHTML()+'</aside></div></div></div>'}
V.quote=qHTML;
function summaryText(){return 'Services: '+Q.svc.map(function(k){return sv(k).n}).join(', ')+'\nNeeds: '+Q.items.join('; ')+'\nTimeline: '+Q.time+'\nName: '+Q.name+'\nContact: '+Q.contact+' ('+Q.pref+')\nDescription: '+Q.desc}
function waLink(){return 'https://wa.me/'+CONFIG.whatsapp+'?text='+encodeURIComponent('Hello CeeTech, I would like a quote.\n\n'+summaryText())}
function submitQuote(btn){
 var f={'form-name':'quote','bot-field':'',services:Q.svc.map(function(k){return sv(k).n}).join(', '),needs:Q.items.join('; '),timeline:Q.time,name:Q.name,contact:Q.contact,preferred_contact:Q.pref,description:Q.desc},ext=/^https?:/.test(CONFIG.formEndpoint),opt;
 if(ext)opt={method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(f)};
 else opt={method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:Object.keys(f).map(function(k){return encodeURIComponent(k)+'='+encodeURIComponent(f[k])}).join('&')};
 btn.disabled=true;btn.textContent='Sending…';
 fetch(CONFIG.formEndpoint,opt).then(function(r){if(!r.ok)throw 0;done(true)}).catch(function(){done(false)});
}
function done(good){
 var body=good?'<h2>Thank you, request received</h2><p>We will contact you by '+esc(Q.pref.toLowerCase())+' soon. You can also speed things up on WhatsApp.</p>':'<h2>We could not send that automatically</h2><p>Your details are saved in this browser. Please send them on WhatsApp instead, or email <a href="mailto:info.cee001@gmail.com">info.cee001@gmail.com</a>.</p>';
 M.innerHTML='<div class="sec pg"><div class="wrap"><div class="card t" style="max-width:640px">'+body+'<pre style="white-space:pre-wrap;font:inherit;background:var(--bg);padding:14px;border-radius:8px">'+esc(summaryText())+'</pre><div class="acts"><a class="btn sm" target="_blank" rel="noopener noreferrer" href="'+waLink()+'">Send on WhatsApp</a><button class="btn sm o" id="nq">Start a new request</button></div></div></div></div>';
 if(good){Q=JSON.parse(JSON.stringify(BLANK));save()}
 $('#nq').onclick=function(){Q=JSON.parse(JSON.stringify(BLANK));save();render()};window.scrollTo(0,0)}
function qBind(){
 var g=function(i){return $('#'+i)},ck=function(n){return [].map.call(M.querySelectorAll('[name='+n+']:checked'),function(x){return x.value})};
 $('#nx').onclick=function(){var s=Q.step;
  if(s===1){Q.svc=ck('svc');if(!Q.svc.length){g('er').textContent='Choose at least one service.';return}Q.items=Q.items.filter(function(t){return Q.svc.some(function(k){return sv(k).items.indexOf(t)>-1})})}
  if(s===2){Q.items=ck('it');Q.time=g('tm').value;if(!Q.items.length){g('er').textContent='Choose at least one item, or go back and change services.';return}}
  if(s===3){Q.name=g('nm').value.trim();Q.contact=g('ct').value.trim();Q.pref=g('pf').value;Q.desc=g('ds').value.trim();
   var e=[!Q.name?'Enter your full name.':'',!(/^\S+@\S+\.\S+$/.test(Q.contact)||/^[+\d][\d\s()-]{6,}$/.test(Q.contact))?'Enter a valid email address or phone number.':'',!Q.pref?'Choose a contact method.':'',Q.desc.length<10?'Describe your project in at least 10 characters.':'',!g('cs').checked?'Please agree to continue.':''];
   for(var i=0;i<5;i++)g('e'+(i+1)).textContent=e[i];save();if(e.join(''))return;
   if(g('hp').value)return;submitQuote(this);return}
  Q.step++;save();render()};
 if($('#bk'))$('#bk').onclick=function(){Q.step--;save();render()};
 M.querySelectorAll('input,select').forEach(function(el){el.addEventListener('change',function(){if(Q.step===1)Q.svc=ck('svc');if(Q.step===2){Q.items=ck('it');Q.time=g('tm').value}$('#sm').innerHTML=sumHTML();save()})})}

var T={home:'Home',services:'Services',about:'About Us',portfolio:'Portfolio',contact:'Contact',privacy:'Privacy Policy',quote:'Request a Quote'};
var first=true;
function render(){if(first||matchMedia('(prefers-reduced-motion:reduce)').matches){first=false;return doRender()}M.classList.add('out');clearTimeout(render.t);render.t=setTimeout(function(){doRender();M.classList.remove('out');M.classList.add('in');setTimeout(function(){M.classList.remove('in')},450)},180)}
function doRender(){var h=(location.hash||'#home').slice(1);if(!V[h]&&!sv(h))h='home';M.innerHTML=V[h]?V[h]():svcPage(h);document.title=(h==='home'?'CeeTech Solutions | ICT, Multimedia and Printing in Freetown':(V[h]?T[h]:sv(h).n)+' | CeeTech Solutions');
 document.querySelectorAll('nav a.l').forEach(function(a){var t=a.getAttribute('href').slice(1);a.removeAttribute('aria-current');if(t===h||(t==='services'&&sv(h)))a.setAttribute('aria-current','page')});
 $('#nav').classList.remove('open');$('#mb').setAttribute('aria-expanded','false');if(h==='quote')qBind();bindCommon();soc();reveal()}
function bindCommon(){
 M.querySelectorAll('[data-svc]').forEach(function(a){a.addEventListener('click',function(){var k=a.dataset.svc;if(Q.svc.indexOf(k)<0)Q.svc.push(k);Q.step=1;save()})});
 var pg=$('#pg');if(pg){var op=function(e){var c=e.target.closest('[data-p]');if(!c)return;var p=D.prj[c.dataset.p],s=sv(p.cat);$('#dbody').innerHTML='<span class="tag">'+esc(s?short(s):'Other')+'</span><h2>'+esc(p.t)+'</h2>'+(p.img?im(p):'<div class="ph">Project photo placeholder</div>')+'<p>'+esc(p.d)+'</p><p class="note">'+esc(p.x)+'</p>';$('#dq').dataset.svc=p.cat;$('#dlg').showModal()};pg.onclick=op;pg.onkeydown=function(e){if(e.key==='Enter')op(e)}}
 var fl=$('#fl');if(fl){var cur='all',q='',up=function(){pg.innerHTML=pcards(cur,q)};fl.addEventListener('click',function(e){var b=e.target.closest('[data-f]');if(!b)return;cur=b.dataset.f;fl.querySelectorAll('.chip').forEach(function(c){c.setAttribute('aria-pressed',c===b?'true':'false')});up()});$('#ps').oninput=function(){q=this.value.trim().toLowerCase();up()}}
 window.scrollTo(0,0);if((location.hash||'#home')!=='#home')M.focus({preventScroll:true})}

$('#dc').onclick=function(){$('#dlg').close()};
$('#dq').onclick=function(){var k=this.dataset.svc;if(k&&Q.svc.indexOf(k)<0)Q.svc.push(k);Q.step=1;save();$('#dlg').close()};
$('#dlg').addEventListener('click',function(e){if(e.target===this)this.close()});
$('#mb').onclick=function(){var o=$('#nav').classList.toggle('open');this.setAttribute('aria-expanded',o)};
$('#th').onclick=function(){var r=document.documentElement,dk=r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;r.dataset.theme=dk?'light':'dark';store('ct',r.dataset.theme)};
var st=store('ct');if(st)document.documentElement.dataset.theme=st;
window.addEventListener('hashchange',render);render();
