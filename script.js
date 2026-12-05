document.getElementById('tg').onclick=function(){document.getElementById('menu').classList.toggle('open')};
document.getElementById('yr').textContent=new Date().getFullYear();
var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12});
document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
var f=document.getElementById('cf');
if(f){f.onsubmit=function(ev){ev.preventDefault();
var s='Project inquiry from '+f.name.value,b='Name: '+f.name.value+'\nEmail: '+f.email.value+'\nService: '+f.service.value+'\n\n'+f.msg.value;
location.href='mailto:youremail@example.com?subject='+encodeURIComponent(s)+'&body='+encodeURIComponent(b)}}
