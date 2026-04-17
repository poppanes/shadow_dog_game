export class UI{
    constructor(game){
        if (!game) {
            throw new Error('UI requires a valid game instance');
        }
        this.game = game;
        this.fontSize = 30;
        this.fontFamily = "Creepster";
        this.livesImage = document.getElementById('lives');
    }
    draw(context){
        context.save();
        context.shadowOffsetX = 2;
        context.shadowOffsetY = 2;
        context.shadowColor = 'white';
        context.shadowBlur = 0;
        context.font = this.fontSize + 'px ' + this.fontFamily;
        context.textAlign = 'left';
        context.fillStyle = this.game.fontColor;
        // 分数显示
        context.fillText('Score: ' + this.game.score, 20, 50);
        // 游戏时间
        context.font = this.fontSize * 0.8 + 'px ' + this.fontFamily;
        context.fillText('Time: ' + (this.game.time * 0.001).toFixed(1), 20, 80);
        //生命头像icon
        for(let i=0;i<this.game.lives;i++){
            context.drawImage(this.livesImage,20*i+20,95,20,20);
        }
        
        // 游戏开始提示(仅在首次游戏且未开始时显示)
        if(!this.game.gameStarted && !this.game.gameOver && this.game.isFirstGame){
            context.textAlign = 'center';
            context.font = this.fontSize * 1.5 + 'px ' + this.fontFamily;
            context.fillText('Press Q to Start', this.game.width * 0.5, this.game.height * 0.5);
        }
        
        // 游戏结束
        if(this.game.gameOver){
            context.textAlign = 'center';
            context.font = this.fontSize * 2 + 'px ' + this.fontFamily;
            if(this.game.gameOver){
                context.textAlign = 'center';
                context.font = this.fontSize * 2 + 'px ' + this.fontFamily;
                // if(this.game.score > 5){
                //优化不做硬码
                if(this.game.score > this.game.winningScore){
                    context.fillText('hey! bro', this.game.width * 0.5, this.game.height * 0.5 - 35);
                    context.font = this.fontSize * 0.7 + 'px ' + this.fontFamily;
                    context.fillText('are you kidding me!!!, plase click 空格', this.game.width * 0.5, this.game.height * 0.5);
                }else{
                    context.fillText('GG', this.game.width * 0.5, this.game.height * 0.5 - 35);
                    context.font = this.fontSize * 0.7 + 'px ' + this.fontFamily;
                    context.fillText('ok,bro,is that all!!!, plase click 空格', this.game.width * 0.5, this.game.height * 0.5);
                }

            }

        }
        context.restore();
    }
}

