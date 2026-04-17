class Particle {
    constructor(game){
        this.game = game;
        this.markedForDeletion = false;
    }
    update(){
        this.x -= this.speedX + this.game.speed;
        this.y -= this.speedY;
        this.size *= 0.97;
        if(this.size <0.5) this.markedForDeletion = true; 
    }
}

//灰尘效果
export class Dust extends Particle {
    constructor(game,x,y){
        super(game);
        this.size = Math.random() * 10+10;
        this.x = x;
        this.y = y;
        this.speedX = Math.random();
        this.speedY = Math.random();
        this.color = 'rgba(1,1,1,0.2)';
    };
    draw(context){
        context.beginPath();
        context.arc(this.x,this.y,this.size,0,Math.PI * 2);
        context.fillStyle = this.color;
        context.fill();
    }
}

//火焰溅射效果
export class Splash extends Particle {
    constructor(game,x,y){
        super(game);
        this.size = Math.random() * 100 + 100;
        // this.x = x;
        // this.y = y;
        this.x = x - this.size * 0.4;
        this.y = y - this.size * 0.5;
        this.speedX = Math.random() * 6 - 4;
        this.speedY = Math.random() * 2 + 1;
        this.gravity = 0;
        this.image = document.getElementById('fire');
    }
    update(){
        super.update();
        this.gravity += 0.1;
        this.y += this.gravity;
    }
    draw(context){
        context.drawImage(this.image,this.x,this.y,this.size,this.size);
    }
}

//拖尾火焰效果
export class Fire extends Particle {
    constructor(game,x,y){
        super(game);
        this.image = document.getElementById('fire');
        this.size = Math.random() * 50 + 50;
        this.x = x;
        this.y = y;
        this.speedX = 1;
        this.speedY = 1;
        //纹理图像旋转对象
        //辅助变量
        this.angle = 0;
        //角速度
        this.va = Math.random() * 0.2 - 0.1;

    }
    update(){
        super.update();
        this.angle += this.va;
        //修正下幅度(波浪运动)
        this.x += Math.sin(this.angle * 5);
    }
    draw(context){
        context.save();
        context.translate(this.x,this.y);
        //上面设置了Canvas 平移，this.x 和 this.y，需要在绘画时设置x y；
        // context.drawImage(this.image,this.x,this.y,this.size,this.size);
        // context.drawImage(this.image,0,0,this.size,this.size);
        //特效并不是在中心点，调整x y位置
        context.drawImage(this.image,-this.size*0.3,-this.size*0.35,this.size,this.size);
        context.restore();
    }
}