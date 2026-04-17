//分数数值浮动
export class FloatingMessages{
    constructor(value,x,y,targetX,targetY){
        //浮动文本
        this.value = value;
        //文字坐标
        this.x = x;
        this.y = y;
        //文字显示位置
        this.targetX = targetX;
        this.targetY = targetY;
        //文本消失
        this.markedForDeletion = false;
        //计时器
        this.timer = 0;
    }
    update(){
        this.x += (this.targetX - this.x) * 0.03;
        this.y += (this.targetY - this.y) * 0.03;
        this.timer++;
        if(this.timer > 100) this.markedForDeletion = true;

    }
    draw(context){
        context.font = '20px Creepster';
        context.fillStyle = 'white';
        context.fillText(this.value,this.x,this.y);
        context.fillStyle = 'black';
        context.fillText(this.value,this.x + 2,this.y + 2);
    }
}