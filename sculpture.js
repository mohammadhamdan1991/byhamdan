// Project a trefoil tube as a stack of fine, depth-sorted cross sections.
const canvas = document.querySelector('canvas')
const pen = canvas.getContext('2d')
const knot = t => [
  Math.sin(t) + 2*Math.sin(2*t),
  Math.cos(t) - 2*Math.cos(2*t),
  -Math.sin(3*t)
]
const rings = Array.from({length: 440}, (_, i) => {
  const t = 2*Math.PI*i/440
  const [x,y,z] = knot(t)
  const [u,v,w] = knot(t+.001)
  const angle = Math.atan2(v-y,u-x)
  const tilt = (w-z)/Math.hypot(u-x,v-y,w-z)
  return {x,y,z,angle,tilt}
})
pen.translate(600,606)
pen.scale(.94,.94)
pen.rotate(-.33)
for (const {x,y,z,angle,tilt} of rings.sort((a,b)=>a.z-b.z)){
  const radius = 118 + z*18
  const light = Math.round(52+18*z)
  pen.save()
  pen.translate(162*x,162*y)
  pen.rotate(angle)
  const glow = pen.createLinearGradient(0,-radius,0,radius)
  glow.addColorStop(0,`hsl(188,100%,${light+15}%)`)
  glow.addColorStop(.34,`hsl(228,100%,${light}%)`)
  glow.addColorStop(.67,'#3227ac')
  glow.addColorStop(1,`hsl(265,100%,${light+10}%)`)
  pen.beginPath()
  pen.ellipse(0,0,radius*Math.abs(tilt),radius,0,0,Math.PI*2)
  pen.fillStyle='rgba(6,7,34,.18)'
  pen.fill()
  pen.strokeStyle=glow
  pen.lineWidth=2.6
  pen.stroke()
  pen.restore()
}
