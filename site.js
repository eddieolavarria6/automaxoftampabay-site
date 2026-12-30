if(!document.title.startsWith('Page not found'))document.head.appendChild(Object.assign(document.createElement('script'),{async:true,crossOrigin:'anonymous',src:'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5759760999283438'}));
(function(){
var close={0:18,1:19,2:19,3:19,4:19,5:19,6:18};
var f=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'short',hour:'numeric',hourCycle:'h23'}).formatToParts(new Date());
var get=function(t){return f.find(function(p){return p.type===t}).value};
var d=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(get('weekday')),h=+get('hour');
var say=h>=9&&h<close[d]?'Open now, until '+(close[d]-12)+'pm':h<9?'Closed now. Opens today at 9am':'Closed now. Opens tomorrow at 9am';
document.querySelectorAll('[data-now]').forEach(function(e){e.textContent=say;e.hidden=false});
document.querySelectorAll('[data-hours] [data-d="'+d+'"]').forEach(function(e){e.classList.add('today')});
var form=document.getElementById('ask');
if(form)form.addEventListener('submit',function(ev){ev.preventDefault();
var v=new FormData(form),t=v.get('message')+(v.get('vehicle')?'\nCar: '+v.get('vehicle'):'')+'\nFrom: '+v.get('name')+(v.get('phone')?', '+v.get('phone'):'');
location.href=ev.submitter&&ev.submitter.value==='sms'?'sms:+17275925108?&body='+encodeURIComponent(t):'mailto:Automaxmarketing22@gmail.com?subject='+encodeURIComponent('Question from '+v.get('name'))+'&body='+encodeURIComponent(t)});
})();
