export class CollisionAnimation {
    constructor(game, x, y){
        if (!game || typeof x !== 'number' || typeof y !== 'number') {
            throw new Error('Invalid parameters: game, x, and y are required');
        }
        this.game = game;
        this.image = document.getElementById('collisionAnimation');
        if (!this.image) {
            console.warn('Collision animation image element not found');
            this.image = new Image();
        }
        this.spriteWidth = 100;
        this.spriteHeight = 90;
        //大小修饰
        this.sizeModifier = Math.random() + 0.5;
        this.width = this.spriteWidth * this.sizeModifier;
        this.height = this.spriteHeight * this.sizeModifier;
        this.x = x - this.width * 0.5;
        this.y = y - this.height * 0.5;
        this.frameX = 0;
        this.maxFrame = 4;
        this.markedForDeletion = false;
        this.fps = Math.random() * 10 + 5;
        this.frameInterval = 1000 / this.fps;
        this.frameTimer = 0;
    }
    update(deltaTimer){
        this.x -= this.game.speed;
        if(this.frameTimer > this.frameInterval){
            this.frameX++;
            this.frameTimer = 0;
        }else {
            this.frameTimer += deltaTimer;
        }

        if(this.frameX >= this.maxFrame) this.markedForDeletion = true;
    }
    draw(context){
        context.drawImage(this.image,this.frameX * this.spriteWidth,0,this.spriteWidth,this.spriteHeight,this.x,this.y,
            this.width,this.height)
    }
}