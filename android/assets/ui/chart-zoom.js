// Activity Tracker charts: pinch to zoom, drag to pan when zoomed, tap a point to read its value.
// Adapted from SMSAnalyzer trend-zoom.js. Only the SVG viewBox changes; the card and legend stay put.
(function(){
 const views=new Map(),gestures=new WeakMap();
 const base=svg=>svg.dataset.vb.split(' ').map(Number);
 const view=svg=>{const key=svg.dataset.chartKey;if(!views.has(key))views.set(key,{scale:1,x:0,y:0});return views.get(key);};
 const host=svg=>svg.parentElement;
 function apply(svg){
  const [w,h]=base(svg),v=view(svg);
  svg.setAttribute('viewBox',[v.x,v.y,w/v.scale,h/v.scale].join(' '));svg.classList.toggle('chart-zoomed',v.scale>1);
  svg.querySelectorAll('circle.entry-point').forEach(dot=>{dot.dataset.r??=dot.getAttribute('r');dot.setAttribute('r',dot.dataset.r/v.scale);});
  const tools=host(svg).querySelector('.chart-zoom-tools');
  if(tools){tools.querySelector('[data-chart-zoom-reset]').hidden=v.scale===1;tools.querySelector('small').textContent=v.scale>1?'Pinch to zoom · drag to pan':'Pinch to zoom';}
 }
 function setView(svg,next){
  const [w,h]=base(svg),v=view(svg);
  v.scale=Math.max(1,Math.min(6,next.scale));v.x=Math.max(0,Math.min(w-w/v.scale,next.x));v.y=Math.max(0,Math.min(h-h/v.scale,next.y));
  if(v.scale<1.01){v.scale=1;v.x=0;v.y=0;}
  apply(svg);
 }
 function selectPoint(svg,clientX,clientY){
  const matrix=svg.getScreenCTM();if(!matrix)return;
  const point=svg.createSVGPoint(),box=svg.viewBox.baseVal;let nearest=null,distance=30;
  for(const dot of svg.querySelectorAll('circle.entry-point')){
   if(!dot.querySelector('title'))continue;
   point.x=dot.cx.baseVal.value;point.y=dot.cy.baseVal.value;
   if(point.x<box.x||point.x>box.x+box.width||point.y<box.y||point.y>box.y+box.height)continue;
   const at=point.matrixTransform(matrix),offset=Math.hypot(clientX-at.x,clientY-at.y);
   if(offset<=distance){nearest=dot;distance=offset;}
  }
  if(!nearest)return;
  svg.querySelectorAll('circle.entry-point.selected').forEach(dot=>dot.classList.remove('selected'));nearest.classList.add('selected');
  const output=host(svg).querySelector('.chart-tap-value');if(output)output.textContent=nearest.querySelector('title').textContent;
 }
 const touchesOf=(e,svg)=>[...e.touches].filter(t=>t.target instanceof Element&&t.target.closest('svg.zoomable-chart')===svg);
 function start(svg,touches){
  const v={...view(svg)},rect=svg.getBoundingClientRect(),[w,h]=base(svg);
  if(touches.length>=2){const [a,b]=touches,mid={x:(a.clientX+b.clientX)/2,y:(a.clientY+b.clientY)/2};gestures.set(svg,{count:2,view:v,distance:Math.max(1,Math.hypot(b.clientX-a.clientX,b.clientY-a.clientY)),anchor:{x:v.x+(mid.x-rect.left)/rect.width*w/v.scale,y:v.y+(mid.y-rect.top)/rect.height*h/v.scale}});}
  else if(touches.length===1)gestures.set(svg,{count:1,tap:true,view:v,x:touches[0].clientX,y:touches[0].clientY});
  else gestures.delete(svg);
 }
 document.addEventListener('touchstart',e=>{const svg=e.target.closest?.('svg.zoomable-chart');if(!svg)return;const touches=touchesOf(e,svg);start(svg,touches);if(touches.length>=2||view(svg).scale>1)e.preventDefault();},{passive:false});
 document.addEventListener('touchmove',e=>{
  const svg=e.target.closest?.('svg.zoomable-chart');if(!svg||!svg.isConnected)return;const touches=touchesOf(e,svg),g=gestures.get(svg);if(!g)return;
  if((touches.length>=2?2:touches.length)!==g.count){start(svg,touches);return;}
  const rect=svg.getBoundingClientRect(),[w,h]=base(svg);
  if(g.count===2){e.preventDefault();const [a,b]=touches,scale=Math.max(1,Math.min(6,g.view.scale*Math.hypot(b.clientX-a.clientX,b.clientY-a.clientY)/g.distance)),fx=((a.clientX+b.clientX)/2-rect.left)/rect.width,fy=((a.clientY+b.clientY)/2-rect.top)/rect.height;setView(svg,{scale,x:g.anchor.x-fx*w/scale,y:g.anchor.y-fy*h/scale});}
  else if(g.count===1){if(g.tap&&Math.hypot(touches[0].clientX-g.x,touches[0].clientY-g.y)<8)return;g.tap=false;if(g.view.scale<=1)return;e.preventDefault();setView(svg,{scale:g.view.scale,x:g.view.x-(touches[0].clientX-g.x)/rect.width*w/g.view.scale,y:g.view.y-(touches[0].clientY-g.y)/rect.height*h/g.view.scale});}
 },{passive:false});
 document.addEventListener('touchend',e=>{const svg=e.target.closest?.('svg.zoomable-chart');if(!svg)return;
  const remaining=touchesOf(e,svg),g=gestures.get(svg),touch=e.changedTouches[0];
  if(!remaining.length&&g?.tap&&touch&&Math.hypot(touch.clientX-g.x,touch.clientY-g.y)<8){selectPoint(svg,touch.clientX,touch.clientY);e.preventDefault();}
  start(svg,remaining);if(remaining.length===1){const next=gestures.get(svg);if(next)next.tap=false;}},{passive:false});
 document.addEventListener('touchcancel',e=>{const svg=e.target.closest?.('svg.zoomable-chart');if(svg)gestures.delete(svg);},{passive:true});
 document.addEventListener('click',e=>{
  const reset=e.target.closest('[data-chart-zoom-reset]');
  if(reset){const svg=reset.closest('fieldset')?.querySelector('svg.zoomable-chart');if(svg){gestures.delete(svg);setView(svg,{scale:1,x:0,y:0});}return;}
  const svg=e.target.closest('svg.zoomable-chart');if(svg)selectPoint(svg,e.clientX,e.clientY);
 });
 window.ChartZoom={
  tools:()=>'<div class="chart-zoom-tools"><small>Pinch to zoom</small><button type="button" class="button-primary secondary-action" data-chart-zoom-reset hidden>Reset</button></div><output class="chart-tap-value" aria-live="polite"></output>',
  restore:()=>document.querySelectorAll('svg.zoomable-chart').forEach(apply)
 };
})();
