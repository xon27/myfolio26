export class ArrowPointer {
  constructor(cursorEl) {
    this.cursor = cursorEl
    this.position = {
      distanceX: 0,
      distanceY: 0,
      distance: 0,
      pointerX: 0,
      pointerY: 0,
    }
    this.previousPointerX = 0
    this.previousPointerY = 0
    this.angle = 0
    this.previousAngle = 0
    this.angleDisplace = 0
    this.degrees = 57.296
    this.cursorSize = 24

    Object.assign(this.cursor.style, {
      boxSizing: 'border-box',
      position: 'fixed',
      top: '0',
      left: '0',
      zIndex: '2147483647',
      width: `${this.cursorSize}px`,
      height: `${this.cursorSize}px`,
      opacity: '0',
      transition: 'opacity 0.2s ease',
      userSelect: 'none',
      pointerEvents: 'none',
    })
  }

  move(event) {
    this.previousPointerX = this.position.pointerX
    this.previousPointerY = this.position.pointerY
    this.position.pointerX = event.clientX
    this.position.pointerY = event.clientY
    this.position.distanceX = this.previousPointerX - this.position.pointerX
    this.position.distanceY = this.previousPointerY - this.position.pointerY
    this.distance = Math.sqrt(
      this.position.distanceY ** 2 + this.position.distanceX ** 2
    )

    const half = this.cursorSize / 2
    this.cursor.style.transform = `translate3d(${this.position.pointerX - half}px, ${this.position.pointerY - half}px, 0)`

    if (this.distance > 1) {
      this.rotate(this.position)
    } else {
      this.cursor.style.transform += ` rotate(${this.angleDisplace}deg)`
    }
  }

  rotate(position) {
    const unsortedAngle =
      Math.atan(
        Math.abs(position.distanceY) / Math.abs(position.distanceX)
      ) * this.degrees
    const style = this.cursor.style
    this.previousAngle = this.angle

    if (position.distanceX <= 0 && position.distanceY >= 0) {
      this.angle = 90 - unsortedAngle
    } else if (position.distanceX < 0 && position.distanceY < 0) {
      this.angle = unsortedAngle + 90
    } else if (position.distanceX >= 0 && position.distanceY <= 0) {
      this.angle = 90 - unsortedAngle + 180
    } else if (position.distanceX > 0 && position.distanceY > 0) {
      this.angle = unsortedAngle + 270
    }

    if (isNaN(this.angle)) {
      this.angle = this.previousAngle
    } else if (this.angle - this.previousAngle <= -270) {
      this.angleDisplace += 360 + this.angle - this.previousAngle
    } else if (this.angle - this.previousAngle >= 270) {
      this.angleDisplace += this.angle - this.previousAngle - 360
    } else {
      this.angleDisplace += this.angle - this.previousAngle
    }

    const half = this.cursorSize / 2
    style.transform = `translate3d(${this.position.pointerX - half}px, ${this.position.pointerY - half}px, 0) rotate(${this.angleDisplace}deg)`
  }

  hidden() {
    this.cursor.style.opacity = '0'
  }
}
