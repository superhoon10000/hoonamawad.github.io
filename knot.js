// Sample a trefoil centerline and sweep a circular profile around its tangent.
(()=>{
const canvas=document.querySelector('#knot'),ctx=canvas.getContext('2d')
const {sin,cos,PI,hypot,max,min}=Math, N=222,M=48, tau=2*PI
const center=t=>[sin(t)+2*sin(2*t),cos(t)-2*cos(2*t),-1.21*sin(3*t)]
const norm=v=>{let l=hypot(...v);return v.map(c=>c/l)}
const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x]
let mesh=[],faces=[]
for(let i=0;i<N;i++){
 const t=tau*i/N,p=center(t),v=norm([cos(t)+4*cos(2*t),-sin(t)+4*sin(2*t),-3.63*cos(3*t)])
 const a=norm(cross(v,[0,0,1])),b=cross(v,a)
 for(let j=0;j<M;j++){
 const ang=tau*j/M,n=a.map((k,h)=>k*cos(ang)+b[h]*sin(ang))
 mesh.push([...p.map((k,h)=>k+.81*n[h]),...n])
 const row=(i+1)%N*M,col=(j+1)%M
 faces.push([i*M+j,row+j,row+col,i*M+col])
 }}
let ax,ay,az,frame,grab
function reset(){ax=.03;ay=-.20;az=.27;request()}
function request(){if(!frame)frame=requestAnimationFrame(draw)}
function draw(){
 frame=0
 let w=canvas.clientWidth,h=canvas.clientHeight,dpr=min(2.25,devicePixelRatio||1)
 canvas.width=w*dpr;canvas.height=h*dpr;ctx.scale(dpr,dpr)
 const sx=sin(ax),cx=cos(ax),sy=sin(ay),cy=cos(ay),sz=sin(az),cz=cos(az)
 function rotate(x,y,z){
 let q=y*cx-z*sx,r=y*sx+z*cx,s=x*cy+r*sy
 return [s*cz-q*sz,s*sz+q*cz,r*cy-x*sy]
 }
 let x1=9,x2=-9,y1=9,y2=-9
 const pts=mesh.map(([x,y,z,u,v,f])=>{
 let [a,b,c]=rotate(x,y,z),[l,k,j]=rotate(u,v,f)
 x1=min(x1,a);x2=max(x2,a);y1=min(y1,b);y2=max(y2,b)
 return [a,b,c,j,l*.32-k*.69+j*.53]})
 let scale=min((w-20)/(x2-x1),(h-16)/(y2-y1),w/6.65,h/5.55)
 for(let p of pts){p[0]=w*.5+(p[0]-(x1+x2)/2)*scale;p[1]=h*.5+(p[1]-(y1+y2)/2)*scale}
 const visible=[]
 for(let f of faces){
 let a=pts[f[0]],b=pts[f[1]],c=pts[f[2]],d=pts[f[3]]
 if(a[3]+b[3]+c[3]+d[3]<-.36)continue
 visible.push([a,b,c,d,(a[2]+b[2]+c[2]+d[2])*.25])}
 visible.sort((a,b)=>a[4]-b[4])
 ctx.lineJoin="round"
 for(let [a,b,c,d,z] of visible){
 let l=(a[4]+b[4]+c[4]+d[4])*.25
 let shade=min(1,max(0,.54+.39*l+.136*z))
 let j=shade**1.25
 ctx.fillStyle='rgb('+ (12+218*j)+','+(46+196*j)+','+(171+84*shade)+')'
 ctx.strokeStyle='rgb('+ (8+24*shade)+','+(31+68*shade)+','+(146+109*shade)+')'
 ctx.lineWidth=w>400?.87:.68
 ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(c[0],c[1]);ctx.lineTo(d[0],d[1]);ctx.closePath();ctx.fill();ctx.stroke()
 }
}
canvas.onpointerdown=e=>{grab=[e.clientX,e.clientY,ax,ay];canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{if(!grab)return;ay=grab[3]+(e.clientX-grab[0])*.009;ax=grab[2]-(e.clientY-grab[1])*.009;request()}
canvas.onlostpointercapture=()=>{grab=null}
canvas.ondblclick=reset
canvas.onkeydown=e=>{if(e.key==='Home')reset();else if(e.key==='ArrowUp')ax+=.14;else if(e.key==='ArrowDown')ax-=.14;else if(e.key==='ArrowLeft')ay-=.14;else if(e.key==='ArrowRight')ay+=.14;else return;e.preventDefault();request()}
new ResizeObserver(request).observe(canvas);reset()
})()
