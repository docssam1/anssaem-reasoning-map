// Both the intro and the lesson use the voice-only envelope, sampled at 24 Hz.
export function docssamFace(g, im, x, y, radius, time, level, bg='#86eed1') {
  g.save()
  g.translate(x,y)
  g.scale(radius/188,radius/188)
  g.beginPath(); g.arc(0,0,188,0,2*Math.PI); g.clip()
  g.fillStyle=bg; g.fillRect(-188,-188,376,376)
  g.rotate(.027*Math.sin(time*2.8)+.03*Math.sin(time*4.3)*level)
  g.translate(-244,-176+2.8*Math.sin(time*3.6)+2*level)
  g.drawImage(im,0,0,500,750)

  const blink=Math.max(0,1-Math.abs((time+.93)%3.19-1.99)/.143)
  if (blink>0) {
    for (const [cx,cy,rx,tilt] of [[202,148,18,.13],[265,162,23,.26]]) {
      g.save(); g.translate(cx,cy); g.rotate(tilt)
      g.beginPath(); g.ellipse(0,0,rx,16.5,0,0,Math.PI*2); g.clip()
      const skin=g.createLinearGradient(0,-16,0,16)
      skin.addColorStop(0,'#f2b387'); skin.addColorStop(.74,'#ffcea5'); skin.addColorStop(1,'#ffd5b4')
      const h=-17+23*Math.min(1,blink*1.5)
      g.fillStyle=skin; g.fillRect(-rx,-18,2*rx,18+h+11*Math.max(0,3*blink-2))
      g.beginPath(); g.moveTo(-rx,h); g.quadraticCurveTo(0,h-8+16*blink,rx,h)
      g.lineWidth=3.4; g.strokeStyle='#422219'; g.stroke()
      g.restore()
    }
  }
  g.translate(219,193); g.rotate(.19)
  if (level>.02) {
    const d=2+16*level, lift=1.5+1.7*Math.sin(3*time)
    g.beginPath(); g.moveTo(-20,-lift)
    g.quadraticCurveTo(0,3-level*9,20,-lift)
    g.bezierCurveTo(10,d*1.4,-11,d*1.4,-20,-lift)
    g.fillStyle='#6d281d'; g.fill(); g.clip()
    g.fillStyle='#ec8171'; g.beginPath(); g.ellipse(1,d,13,d*.4,0,0,Math.PI*2); g.fill()
    g.fillStyle='#fff6e5'; g.beginPath(); g.ellipse(0,-4,17,5,0,0,Math.PI*2); g.fill()
  }
  g.restore()
}
