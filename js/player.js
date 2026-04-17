import {Sitting,Running,Jumping,Falling,Rolling,Diving,Hit} from './playerStates.js';
import {CollisionAnimation} from './collisionAnimation.js';
import {FloatingMessages} from './floatingMessages.js';
export class Player {
    constructor(game){
        this.game = game;
        //玩家显示精灵图
        this.width = 1200/12;
        this.height = 913/10;
        this.image = document.getElementById('player');
        this.x = 0;
        //设置玩家初始位置
        this.y = this.game.height - this.height - this.game.groundMargin;
        //垂直速度
        this.vy = 0;
        //重力
        this.weight = 1;
        //移动速度
        this.speed = 0;
        this.maxSpeed = 10;
        //精灵图状态切换
        this.frameX = 0;
        this.frameY = 0;
        //玩家状态切换存储
        //修改了实例后需要重新实例化
        // this.states=[new Sitting(this),new Running(this),new Jumping(this),new Falling(this),new Rolling(this)];
        this.states=[new Sitting(this.game),new Running(this.game),new Jumping(this.game),new Falling(this.game),
        new Rolling(this.game),new Diving(this.game),new Hit(this.game)];
        // //当前玩家状态选中
        // this.currentState = this.states[0];
        // //调用当前玩家状态的enter方法[播放器的对象]
        // this.currentState.enter();

        //精灵动画最大帧
        this.maxFrame;
        //配合动画流畅播放还需要三个变量
        //帧率
        this.fps = 20;
        //每帧间隔时间
        this.frameInterval = 1000/this.fps;
        this.frameTimer = 0;
        this.currentState = null;

    }
    //这里要传入input对象，用来控制移动
    update(input,deltaTime){
        //c测试
        // this.x++;
        // this.x += this.speed;
        //水平运动
        // if(input.includes('ArrowLeft'))this.x -= this.maxSpeed;
        // else if(input.includes('ArrowRight'))this.x += this.maxSpeed;
        //修改一个BUG（碰撞晕之后还可以左右移动）
        // this.x += this.speed;
        if((input.includes('ArrowRight') || input.includes('d')) && this.currentState !== this.states[6]) this.x += this.maxSpeed;
        else if((input.includes('ArrowLeft') || input.includes('a')) && this.currentState !== this.states[6]) this.x -= this.maxSpeed;
        else this.speed = 0;
        //水平移动边界
        if(this.x < 0)this.x = 0;
        else if(this.x > this.game.width-this.width) this.x = this.game.width-this.width;
        else this.speed =0;
        //垂直运动
        //做到跳跃时会注销该代码，并且会优化
        // if(input.includes('ArrowUp') && this.onGround())this.vy -= 20;
        this.y += this.vy;
        if(!this.onGround())this.vy += this.weight;
        else this.vy = 0;
        //处理角色边界
        // if(this.y < 0) this.y = 0;
        //处理角色冲出地板
        if(this.y > this.game.height - this.height - this.game.groundMargin) this.y = this.game.height 
        - this.height - this.game.groundMargin;

        //按键按下状态运行
        this.currentState.handleInput(input);

        //精灵动画
        // if(this.frameX  < this.maxFrame) this.frameX++;
        // else this.frameX = 0;
        // //优化实现流畅、稳定动画
        if(this.frameTimer > this.frameInterval){
            this.frameTimer = 0;
            if(this.frameX < this.maxFrame) this.frameX++;
            else this.frameX = 0;
        }else{
            this.frameTimer += deltaTime;
        }
        //更新调用碰撞
        this.checkCollision();
    }
    draw(context){
        //测试
        // context.fillStyle = 'red';
        // context.fillRect(this.x,this.y,this.width,this.height);
        context.drawImage(this.image,this.frameX*this.width,this.frameY*this.height,this.width,this.height,
        this.x,this.y,this.width,this.height);
        //盒子状态为true时显示方框
        if(this.game.debug)context.strokeRect(this.x,this.y,this.width,this.height);
    }
    //判断是否在地面上
    onGround(){
        return this.y >= this.game.height - this.height - this.game.groundMargin;
    }
    //按下按键时精灵图状态切换
    setState(state,speed){
        this.currentState = this.states[state];
        //背景图速度
        this.game.speed = this.game.maxSpeed * speed;
        this.currentState.enter();
    }
    //检查碰撞
    checkCollision(){
        this.game.enemies.forEach(enemy =>{
            if(//判断X，Y轴碰撞
                enemy.x < this.x + this.width &&
                enemy.x + enemy.width > this.x &&
                enemy.y < this.y + this.height &&
                enemy.y + enemy.height > this.y
            ){
                //碰撞后删除敌人
                enemy.markedForDeletion = true; 
                //碰撞后添加动画数组
                this.game.collisions.push(new CollisionAnimation(this.game,enemy.x + enemy.width * 0.5,enemy.y +
                    enemy.height * 0.5));
                //碰撞后音效
                this.game.playCollisionSound();
                    //判断当前状态是否是俯冲或滚动，如果是则加分，否则设置为眩晕状态
                if(this.currentState === this.states[4] || this.currentState === this.states[5]){
                    this.game.score++;
                    this.game.floatingMessages.push(new FloatingMessages('+1',enemy.x,enemy.y,150,100));
                }else{
                    //眩晕状态
                    this.setState(6,0);
                    // // 碰撞到之后，生命值减1
                    // this.game.lives--;
                    
                    // //碰撞到之后，分数扣除
                    // this.game.score -= 1;
                    
                    //优化，分数不会为负数
                    if(this.game.score <= 0){
                        this.game.lives--;
                    }else{
                        this.game.score -=1;
                        this.game.lives--;
                    }
                    //如果生命值为0，则游戏结束
                    if(this.game.lives <= 0) this.game.gameOver = true;
                }
                //加分
                // this.game.score++;
            }
        })
    }
}