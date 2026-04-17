//引入特效
import {Dust,Fire,Splash} from './particles.js';
//新建各种转态枚举
const states ={
    SITTING: 0,
    RUNNING: 1,
    JUMPING: 2,
    FALLING: 3,
    ROLLING: 4,
    DIVING: 5,
    HIT: 6,
}

//创建父类状态
class State{
    constructor(state,game){
        this.state = state;
        this.game = game;
    }
}
//子类枚举个形态设置
//站立状态
export class Sitting extends State {
    // constructor(player){
    //     super('SITTING');
    //     this.player = player;
    // }
    constructor(game){
        //调用父元素的构造函数
        super('SITTING',game);
    }
    enter(){
        //防止频闪设置x=0
        this.game.player.frameX = 0;
        //设置精灵图位置
        this.game.player.frameY = 5;
        //站立状态最大数量
        this.game.player.maxFrame = 4;
    }
    handleInput(input){
        //只有当下键和方向键同时按下时才切换到RUNNING
        //避免与Running状态的handleInput冲突导致频闪
        const hasDownKey = input.includes('ArrowDown') || input.includes('s');
        const hasHorizontalKey = input.includes('ArrowLeft') || input.includes('ArrowRight') || input.includes('d') || input.includes('a');
        
        if(hasHorizontalKey && !hasDownKey){
            this.game.player.setState(states.RUNNING,1);
        }else if(input.includes('Enter')){
            this.game.player.setState(states.ROLLING,2);
        }
    }
}

//奔跑状态
export class Running extends State {
    // constructor(player){
    //     super('RUNNING');
    //     this.player = player;
    // }
    constructor(game){
        super('RUNNING',game);
    }
    enter(){
        this.game.player.frameX = 0;
        this.game.player.frameY = 3;
        this.game.player.maxFrame = 8;
    }     
    handleInput(input){
        if(input.includes('ArrowDown') || input.includes('s')){
            this.game.player.setState(states.SITTING,0);
        }else if(input.includes('ArrowUp') || input.includes('w')){
            this.game.player.setState(states.JUMPING,1);
        }else if(input.includes('Enter')){
            this.game.player.setState(states.ROLLING,2);
        }
        //奔跑时产生粒子效果
        // this.game.particles.push(new Dust(this.game,this.game.player.x + this.game.player.width * 0.6,this.game.player.y + this.game.player.height));

        this.game.particles.unshift(new Dust(this.game,this.game.player.x + this.game.player.width * 0.6,this.game.player.y + this.game.player.height));
    }
    
}
//跳跃状态
export class Jumping extends State{
    // constructor(player){
    //     super('JUMPING');
    //     this.player = player;
    // }
    constructor(game){
        super('JUMPING',game);
    }
    enter(){
        //判断如果在地上，跳跃
        if(this.game.player.onGround())this.game.player.vy -= 30;
        this.game.player.frameY = 1;
        this.game.player.maxFrame = 6;
        this.game.player.frameX = 0;
    }
    handleInput(input){
        if(this.game.player.vy > this.game.player.weight){
            this.game.player.setState(states.FALLING,1);
        }else if(input.includes('Enter')){
            this.game.player.setState(states.ROLLING,2);
        }else if(input.includes('ArrowDown') || input.includes('s')){
            this.game.player.setState(states.DIVING,0);
        }
    }
}

//落下状态
export class Falling extends State{
    // constructor(player){
    //     super('FALLING');
    //     this.player = player;
    // }
    constructor(game){
        super('FALLING',game);
    }
    enter(){
        this.game.player.frameY = 2;
        this.game.player.maxFrame = 6;
        this.game.player.frameX = 0;
    }
    handleInput(input){
        if(this.game.player.onGround()){
            this.game.player.setState(states.RUNNING,1);
        }else if(input.includes('ArroDown') || input.includes('s')){
            this.game.player.setState(states.DIVING,0);
        }
    }
}

//滚落状态
export class Rolling extends State{
    // constructor(player){
    //     super('ROLLING');
    //     this.player = player;
    // }
    constructor(game){
        super('ROLLING',game);
    }
    enter(){
        this.game.player.frameY = 6;
        this.game.player.maxFrame = 6;
        this.game.player.frameX = 0;
    }
    handleInput(input){
        if(!input.includes('Enter') && this.game.player.onGround()){
            this.game.player.setState(states.RUNNING,1);
        }else if(!input.includes('Enter') && !this.game.player.onGround()){
            this.game.player.setState(states.FALLING,1)
        }else if(input.includes('Enter') && (input.includes('ArrowUp') || input.includes('w')) && this.game.player.onGround()){
            this.game.player.vy = -27;
        }else if((input.includes('ArrowDown') || input.includes('s')) && !this.game.player.onGround()){
            this.game.player.setState(states.DIVING,0);
        }
        //添加特效
        // this.game.particles.push(new Fire(this.game,this.game.player.x + this.game.player.width * 0.5,this.game.player.y + this.game.player.height * 0.5));
        //修改新的添加方法-返回一个新数组
        this.game.particles.unshift(new Fire(this.game,this.game.player.x + this.game.player.width * 0.5,this.game.player.y + this.game.player.height * 0.5));
    }
}

//俯冲状态
export class Diving extends State{
    constructor(game){
        super('DIVING',game);
    }
    enter(){
        this.game.player.frameY = 6;
        this.game.player.maxFrame = 6;
        this.game.player.frameX = 0;
        this.game.player.vy = 15;
    }
    handleInput(input){
        if(this.game.player.onGround()){
            this.game.player.setState(states.RUNNING,1);
            for(var i=0;i<10;i++){
                this.game.particles.unshift(new Splash(this.game,this.game.player.x + this.game.player.width * 0.5,this.game.player.y + this.game.player.height))
            }
            
        }else if(input.includes('Enter') && this.game.player.onGround()){
            this.game.player.setState(states.ROLLING,2);
        }
        this.game.particles.unshift(new Fire(this.game,this.game.player.x + this.game.player.width * 0.5,this.game.player.y + this.game.player.height * 0.5));

    }
}

//眩晕状态（被命中）
export class Hit extends State{
    constructor(game){
        super('HIT',game);
    }
    enter(){
        this.game.player.frameY = 4;
        this.game.player.maxFrame = 10;
        this.game.player.frameX = 0;
    }
    handleInput(input){
        if(this.game.player.frameX >= 10 && this.game.player.onGround()){
            this.game.player.setState(states.RUNNING,1);
        }else if(this.game.player.frameX >= 10 && !this.game.player.onGround()){
            this.game.player.setState(states.FALLING,2);
        }
    }
}