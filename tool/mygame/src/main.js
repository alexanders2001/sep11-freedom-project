import kaboom from "kaboom"

const k = kaboom()

k.loadSprite("bean", "sprites/bean.png")

k.add([
	k.pos(120, 80),
	k.sprite("bean"),
])

const left = keyIsDown('left')
const right = keyIsDown('right')
const up = keyIsDown('up')
const down = keyIsDown('down')
k.onClick(() => k.addKaboom(k.mousePos()))