// The initial pose is a pre-rendered frame. Build the mesh only on interaction.
(() => {
  const canvas = document.querySelector('#knot')
  const poster = document.querySelector('#knot-poster')
  const { sin, cos, PI, hypot, max, min } = Math
  const N = 132, M = 28, tau = 2 * PI
  const W = 500, H = 416
  let ctx, points, faces, visible, colors, strokes
  let ax = .03, ay = -.20, grab, frame = 0, last = -Infinity
  const sz = sin(.27), cz = cos(.27)
  function init() {
    // Fixed pixel budget, including high-DPI screens. No per-frame buffer resizing.
    canvas.width = 750
    canvas.height = 624
    ctx = canvas.getContext('2d')
    if (!ctx) return false
    ctx.scale(1.5, 1.5)
    ctx.lineJoin = 'round'
    ctx.lineWidth = .87
    points = []
    faces = []
    visible = []
    colors = []
    strokes = []
    for (let i = 0; i < 256; i++) {
      const s = i / 255, j = s ** 1.25
      colors.push('rgb(' + Math.round(12 + 218*j) + ',' + Math.round(46 + 196*j) + ',' + Math.round(171 + 84*s) + ')')
      strokes.push('rgb(' + Math.round(8 + 24*s) + ',' + Math.round(31 + 68*s) + ',' + Math.round(146 + 109*s) + ')')
    }
    for (let i = 0; i < N; i++) {
      const t = tau*i/N, x = sin(t)+2*sin(2*t), y = cos(t)-2*cos(2*t), z = -1.21*sin(3*t)
      const dx = cos(t)+4*cos(2*t), dy = -sin(t)+4*sin(2*t), dz = -3.63*cos(3*t)
      const len = hypot(dx,dy,dz), xy = hypot(dx,dy)
      for (let j = 0; j < M; j++) {
        const a = tau*j/M, u = cos(a), v = sin(a)
        const l = (dy*u + dx*dz/len*v)/xy, k = (-dx*u + dy*dz/len*v)/xy, h = -xy/len*v
        points.push({x:x+.81*l,y:y+.81*k,z:z+.81*h,l,k,h,X:0,Y:0,Z:0,facing:0,light:0})
      }
    }
    for (let i = 0; i < N; i++) {
      const row = i*M, next = ((i+1)%N)*M
      for (let j = 0; j < M; j++) {
        const col = (j+1)%M
        faces.push({a:points[row+j], b:points[next+j], c:points[next+col], d:points[row+col], z:0})
      }
    }
    return true
  }
  function request() {
    if (!frame) frame = requestAnimationFrame(draw)
  }
  function draw(now) {
    frame = 0
    if (now-last < 32) return request()
    if (!ctx && !init()) return
    last = now
    const sx=sin(ax), cx=cos(ax), sy=sin(ay), cy=cos(ay)
    let x1=9, x2=-9, y1=9, y2=-9
    for (const p of points) {
      const q=p.y*cx-p.z*sx, r=p.y*sx+p.z*cx, s=p.x*cy+r*sy
      p.X=s*cz-q*sz
      p.Y=s*sz+q*cz
      p.Z=r*cy-p.x*sy
      x1=min(x1,p.X); x2=max(x2,p.X); y1=min(y1,p.Y); y2=max(y2,p.Y)
      const b=p.k*cx-p.h*sx, c=p.k*sx+p.h*cx, a=p.l*cy+c*sy
      p.facing=c*cy-p.l*sy
      p.light=(a*cz-b*sz)*.32-(a*sz+b*cz)*.69+p.facing*.53
    }
    const scale=min((W-20)/(x2-x1),(H-16)/(y2-y1),W/6.65,H/5.55)
    for (const p of points) {
      p.X=W*.5+(p.X-(x1+x2)/2)*scale
      p.Y=H*.5+(p.Y-(y1+y2)/2)*scale
    }
    visible.length=0
    for (const f of faces) {
      const {a,b,c,d}=f
      if (a.facing+b.facing+c.facing+d.facing < -.36) continue
      f.z=(a.Z+b.Z+c.Z+d.Z)*.25
      visible.push(f)
    }
    visible.sort((a,b)=>a.z-b.z)
    ctx.clearRect(0,0,W,H)
    for (const {a,b,c,d,z} of visible) {
      const light=(a.light+b.light+c.light+d.light)*.25
      const shade=Math.round(255*min(1,max(0,.54+.39*light+.136*z)))
      ctx.fillStyle=colors[shade]
      ctx.strokeStyle=strokes[shade]
      ctx.beginPath()
      ctx.moveTo(a.X,a.Y); ctx.lineTo(b.X,b.Y); ctx.lineTo(c.X,c.Y); ctx.lineTo(d.X,d.Y)
      ctx.closePath(); ctx.fill(); ctx.stroke()
    }
    if (poster) poster.hidden = true
  }
  canvas.onpointerdown=e=>{
    if (!e.isPrimary || e.button !== 0) return
    grab=[e.clientX,e.clientY,ax,ay]
    canvas.setPointerCapture(e.pointerId)
  }
  canvas.onpointermove=e=>{
    if (!grab || !e.isPrimary) return
    ay=grab[3]+(e.clientX-grab[0])*.009
    ax=grab[2]-(e.clientY-grab[1])*.009
    request()
  }
  canvas.onlostpointercapture=canvas.onpointercancel=canvas.onpointerup=()=>{grab=null}
  canvas.ondblclick=()=>{ax=.03;ay=-.20;request()}
  canvas.onkeydown=e=>{
    if (e.key==='Home') {ax=.03;ay=-.20}
    else if(e.key==='ArrowUp') ax+=.14
    else if(e.key==='ArrowDown') ax-=.14
    else if(e.key==='ArrowLeft') ay-=.14
    else if(e.key==='ArrowRight') ay+=.14
    else return
    e.preventDefault()
    request()
  }
  if (poster) poster.onerror=request
  if (!poster || (poster.complete && !poster.naturalWidth)) request()
})()
