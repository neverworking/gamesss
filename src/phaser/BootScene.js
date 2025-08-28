import Phaser from 'phaser'

export default class BootScene extends Phaser.Scene {
  constructor(){ super({ key: 'BootScene' }) }
  preload(){
    // nothing to load from external files — textures generated procedurally
  }
  create(){
    // create Taylor texture (pixel-style)
    const g = this.add.graphics()
    // Taylor: 16x24 pixels scaled into texture size 32x48
    // hair
    g.fillStyle(0x7b4a46, 1)
    g.fillRect(4,2,24,8)
    // skin (head)
    g.fillStyle(0xf6d9bd, 1)
    g.fillRect(10,10,12,8)
    // dress
    g.fillStyle(0xe11d48, 1)
    g.fillRect(6,18,20,22)
    // eyes
    g.fillStyle(0x0f172a, 1)
    g.fillRect(14,14,2,2)
    g.fillRect(18,14,2,2)
    g.generateTexture('taylor', 32, 48)
    g.clear()

    // BF texture
    g.fillStyle(0x1f2937,1)
    g.fillRect(4,4,24,8) // hair
    g.fillStyle(0xf6d9bd,1)
    g.fillRect(10,12,12,8) // head
    g.fillStyle(0x0f172a,1)
    g.fillRect(8,20,16,20) // suit
    g.generateTexture('bf', 32, 48)
    g.clear()

    // ring texture
    g.fillStyle(0xfcd34d,1)
    g.fillCircle(8,8,6)
    g.fillStyle(0xffffff,1)
    g.fillRect(10,4,2,6)
    g.generateTexture('ring', 24, 24)
    g.clear()

    // particle
    g.fillStyle(0xffffff,1)
    g.fillRect(0,0,4,4)
    g.generateTexture('p', 4,4)
    g.clear()

    this.scene.start('StartScene')
  }
}
