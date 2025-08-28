import Phaser from 'phaser'

export default class OverworldScene extends Phaser.Scene {
  constructor(){ super({ key: 'OverworldScene' }) }
  create(){
    const W = this.scale.width; const H = this.scale.height
    // simple parallax-like background
    this.add.rectangle(W/2, H/2, W, H, 0x1e1b3a)
    // decorative stars
    for (let i=0;i<60;i++){
      const x = Phaser.Math.Between(0,W); const y = Phaser.Math.Between(0,H - 160)
      const s = this.add.circle(x,y,1, 0xffffff, 0.06)
    }

    // ground
    this.add.rectangle(W/2, H - 60, W, 120, 0x071028)

    // stepping tiles (path)
    this.positions = [120,260,400,540,680,820]
    for (let i=0;i<this.positions.length;i++){
      const x = this.positions[i]
      const tile = this.add.rectangle(x, H - 86, 120, 64, i === 0 ? 0x38b6ff : 0x223344)
      // flower
      this.add.circle(x - 28, H - 94, 6, 0xffc0cb)
      this.add.circle(x + 28, H - 94, 6, 0xffc0cb)
    }

    // physics player
    this.player = this.physics.add.sprite(this.positions[0], H - 110, 'taylor')
    this.player.setCollideWorldBounds(true)
    this.player.setScale(1.6)
    this.player.body.setSize(20,34)

    // camera
    this.cameras.main.setBounds(0,0,W,H)
    this.cameras.main.startFollow(this.player, true, 0.1, 0.1)

    // inputs
    this.cursors = this.input.keyboard.createCursorKeys()
    this.wasd = this.input.keyboard.addKeys('W,A,S,D')

    // proposal zone
    const lastX = this.positions[this.positions.length -1]
    this.proposalZone = new Phaser.Geom.Rectangle(lastX - 40, H - 140, 80, 120)
    this.proposed = false

    // show small UI hint
    this.add.text(12,12, 'Move Taylor to the glowing garden to trigger the proposal', { font: '12px monospace', fill: '#dbeafe' })

    // mobile controls: simple clickable arrows
    const style = { font: '16px monospace', fill: '#fff' }
    this.add.text(12,32, 'Arrows/WASD to move', style)
  }

  update(){
    const speed = 140
    const p = this.player
    p.body.setVelocity(0)
    if (this.cursors.left.isDown || this.wasd.A.isDown){ p.body.setVelocityX(-speed) }
    else if (this.cursors.right.isDown || this.wasd.D.isDown){ p.body.setVelocityX(speed) }
    if (this.cursors.up.isDown || this.wasd.W.isDown){ p.body.setVelocityY(-speed) }
    else if (this.cursors.down.isDown || this.wasd.S.isDown){ p.body.setVelocityY(speed) }

    // simple damping
    p.body.velocity.x *= 0.99; p.body.velocity.y *= 0.99

    // check proposal zone
    if (!this.proposed){
      const inside = Phaser.Geom.Rectangle.Contains(this.proposalZone, p.x, p.y)
      if (inside){
        this.proposed = true
        // pause input and transition
        this.time.delayedCall(200, ()=>{
          this.scene.start('ProposalScene', { px: p.x, py: p.y })
        })
      }
    }
  }
}
