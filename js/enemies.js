//父类型怪物
class Enemy {
    constructor(){
        this.frameX = 0;
        this.frameY = 0;
        this.fps = 20;
        this.frameInterval = 1000/this.fps;
        //帧计时器
        this.frameTimer = 0;
        //删除
        this.markedForDeletion = false;
    }
    update(deltaTime){
        //怪物运动
        // this.x -= this.speedX;
        //设定角色移动和怪物移动速度协和
        this.x -= this.speedX + this.game.speed;
        this.y += this.speedY;
        if(this.frameTimer > this.frameInterval ){
            this.frameTimer = 0;
            if(this.frameX < this.maxFrame) this.frameX++;
            else this.frameX = 0;
        }else{
            this.frameTimer += deltaTime;
        }
        //检查敌人是否在屏幕外
        if(this.x + this.width < 0)this.markedForDeletion = true;

    }
    draw(context){
        //绘制怪物
        context.drawImage(this.image,this.width*this.frameX,0,this.width,this.height,this.x,this.y,this.width,this.height);
        //显示碰撞盒子
        if(this.game.debug) context.strokeRect(this.x,this.y,this.width,this.height);
    }
}

//子类型怪物
//飞行怪
export class FlyingEnemy extends Enemy{
    constructor(game){
        super();
        this.game = game;
        this.width = 360/6;
        this.height = 44;
        //控制出现位置
        // this.x = 200;
        // this.y = 200;
        // this.x = this.game.width ;
        this.x = this.game.width + Math.random() * this.game.width * 0.5;
        //y随机性出现并且高于地面高度
        this.y = Math.random() * this.game.height * 0.5;
        //怪物速度
        //this.speedX = 0;
        //设置随机性
        //this.speedX = 2;
        this.speedX = Math.random() + 1;
        this.speedY = 0;
        this.maxFrame = 5;
        this.image = document.getElementById("enemy_fly");
        //设置抛物线运动轨迹(仅限于飞行怪)
        //角度
        this.angle = 0;
        this.va = Math.random() * 0.1+0.1;
    }
    update(deltaTime){
        //super引用父类方法
        super.update(deltaTime);
        //飞行怪自己的方法
        //抛物线运动
        this.angle += this.va;
        //影响到y值
        this.y += Math.sin(this.angle)

    }
}

//地面植物怪
export class GroundEnemy extends Enemy{
    constructor(game){
        super();
        this.game = game;
        this.width = 120/2;
        this.height = 87;
        this.x = this.game.width;
        this.y = this.game.height - this.height - this.game.groundMargin;
        this.image = document.getElementById('enemy_plant');
        this.speedX = 0;
        this.speedY = 0;
        this.maxFrame = 1;
    }
}

//空中蜘蛛怪
export class ClimbingEnemy extends Enemy{
    constructor(game){
        super();
        this.game = game;
        this.width = 720/6;
        this.height = 144;
        this.x = this.game.width;
        this.y = this.game.height * Math.random() * 0.5;
        this.image = document.getElementById('enemy_spider_big');
        this.speedX = 0;
        this.speedY = Math.random() > 0.5 ? 1 : -1;
        this.maxFrame = 5;
    }
    update(deltaTime){
        super.update(deltaTime);
        //设置蜘蛛触碰到地面后反弹
        //Y轴速度负数向上走
        if(this.y > this.game.height - this.height - this.game.groundMargin) this.speedY *= -1;
        //爬出屏幕后删除
        if(this.y < -this.height) this.markedForDeletion = true;

    }
    draw(context){
        super.draw(context);
        //画蜘蛛线
        context.beginPath();
        context.moveTo(this.x + this.width/2,0);
        context.lineTo(this.x + this.width/2,this.y+50);
        context.stroke();
    }
}