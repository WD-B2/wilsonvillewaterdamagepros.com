(function(){
var d=document.getElementById('mob-drawer');
var b=document.querySelector('.hamburger');
var c=document.querySelector('.mob-close');
if(!d||!b){return;}
function setOpen(o){
 d.classList.toggle('open',o);
 b.setAttribute('aria-expanded',o?'true':'false');
 if(o&&c){c.focus();}
 if(!o){b.focus();}
}
b.addEventListener('click',function(){setOpen(true);});
if(c){c.addEventListener('click',function(){setOpen(false);});}
d.addEventListener('click',function(e){if(e.target.tagName==='A'){d.classList.remove('open');b.setAttribute('aria-expanded','false');}});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&d.classList.contains('open')){setOpen(false);}});
var mq=window.matchMedia('(min-width:1024px)');
function onChange(){if(mq.matches){d.classList.remove('open');b.setAttribute('aria-expanded','false');}}
if(mq.addEventListener){mq.addEventListener('change',onChange);}else if(mq.addListener){mq.addListener(onChange);}
})();
