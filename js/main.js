import {Player} from './player.js';
import {InputHandler} from './input.js';
import {Background} from './background.js';
import {FlyingEnemy,GroundEnemy,ClimbingEnemy} from './enemies.js';
import {UI} from './UI.js';

window.addEventListener('load',function(){
    var canvas = document.getElementById('canvas1');
    var ctx = canvas.getContext('2d');
    canvas.width = 900;
    canvas.height = 500;
    //游戏逻辑对象
    class Game {
        constructor(width,height){
            this.width = width;
            this.height = height;
            //设置角色初始边距(角色底部距离地面)
            // this.groundMargin = 50;
            //优化下，使玩家的距离贴合背景图
            this.groundMargin = 80;
            //动画背景移动速度
            // this.speed = 3;
            //优化，设置最大速度调整初始速度
            this.speed = 0;
            this.maxSpeed = 6;
            //添加对象
             //背景对象
            this.background = new Background(this);
            //this是game对象
            this.player = new Player(this);
            this.input = new InputHandler(this);
            this.UI = new UI(this);
            //背景音乐
            this.backgroundMusic = document.getElementById('backgroundMusic');
            this.backgroundMusic.volume = 0.3;
            //特效
            this.particles = [];
            //碰撞
            this.collisions = [];
            //怪物数组
            this.enemies = [];
            //浮动数组
            this.floatingMessages = [];
            //间隔时间生成怪物
            this.enemyTimer = 0;
            this.enemyInterval = 1000;
            //碰撞盒子状态
            this.debug = false;
            //分数
            this.score = 0;
            this.fontColor = 'black';
            //游戏时间
            this.time = 0;
            this.maxTime = 40000;
            //结束方式
            this.gameOver = false;
            //游戏生命数值
            this.lives = 5;
            //游戏胜利分数-待定
            this.winningScore = 40;
            //游戏是否开始
            this.gameStarted = false;
            //是否首次游戏
            this.isFirstGame = true;
            //优化结构代码吧选中状态添加到game
            //当前玩家状态选中
            this.player.currentState = this.player.states[0];
            //调用当前玩家状态的enter方法[播放器的对象]
            this.player.currentState.enter();
            // console.log(this.particles)
            //最大粒子特效
            this.maxParticles = 50;
            //碰撞怪物音效
            this.sound = new Audio('../zkwang_Video/explodemini.wav');
            this.sound.volume = 0.3;
            //音效开关
            this.soundEnabled = true;
            
        }
        
        update(deltaTime){
            //如果游戏未开始,不更新游戏逻辑
            if(!this.gameStarted) return;
            
            //时间超过就会停止游戏
            this.time += deltaTime;
            if(this.time > this.maxTime) this.gameOver = true;
            //生命值为0时游戏结束
            if(this.lives <= 0) this.gameOver = true;
            //达到胜利分数时游戏结束
            // if(this.score >= this.winningScore) this.gameOver = true;
            // console.log(this.gameOver);
            //调整了下顺序，背景图优先渲染
            this.background.update();
            //这里传入input对象keys属性
            this.player.update(this.input.keys,deltaTime);
            //游戏内怪物更新
            if(this.enemyTimer > this.enemyInterval){
                this.addEnemy();
                this.enemyTimer = 0;
            }else{
                this.enemyTimer += deltaTime;
            }
            //更新怪物
            this.enemies.forEach(enemy =>{
                enemy.update(deltaTime);
                // if(enemy.markedForDeletion)this.enemies.splice(this.enemies.indexOf(enemy),1);
            })
            //粒子特效更新
            this.particles.forEach((particles,index) =>{
                particles.update();
                // if(particles.markedForDeletion)this.particles.splice(index,1);
            })
             //粒子特效删除
            // if(this.particles.length > 50){
            //     this.particles.splice(0,50);
            // }
            //优化 最好不要存在硬编码
            if(this.particles.length > this.maxParticles){
                // this.particles = this.particles.slice(0,this.maxParticles);
                this.particles.length = this.maxParticles;
            }
            //浮动特效更新
            this.floatingMessages.forEach(message =>{
                message.update();
            })
            //删除浮动
            this.floatingMessages = this.floatingMessages.filter(message => !message.markedForDeletion);
           
            //碰撞动画更新
            this.collisions.forEach((collision,index) =>{
                collision.update(deltaTime);
                // if(collision.markedForDeletion) this.collisions.splice(index,1);
            })
            //优化删除更新
            //怪物
            this.enemies = this.enemies.filter(enemy => !enemy.markedForDeletion);
            //粒子特效
            this.particles = this.particles.filter(particles => !particles.markedForDeletion);
            //碰撞
            this.collisions = this.collisions.filter(collision => !collision.markedForDeletion)
            //
        }
        draw(context){
            this.background.draw(context);
            this.player.draw(context);
            this.enemies.forEach(enemy =>{
                enemy.draw(context);
            })
           
            this.particles.forEach(particles =>{
                particles.draw(context);
            })
            this.collisions.forEach(collision =>{
                collision.draw(context);
            })
            this.UI.draw(context);
            this.floatingMessages.forEach(message =>{
                message.draw(context);
            })
        }
        //添加游戏怪物类
        addEnemy(){
            //地面怪物添加
            if(this.speed > 0 && Math.random() < 0.5)this.enemies.push(new GroundEnemy(this));
            else if(this.speed > 0) this.enemies.push(new ClimbingEnemy(this));
            //空中怪物添加
            this.enemies.push(new FlyingEnemy(this));
            //打印怪物
            // console.log(this.enemies);
        }

        //重置游戏
        resetGame(){
            this.time = 0;
            this.score = 0;
            this.gameOver = false;
            this.speed = 0;
            this.enemies = [];
            this.particles = [];
            this.collisions = [];
            this.floatingMessages = [];
            this.enemyTimer = 0;
            this.player.currentState = this.player.states[0];
            this.player.currentState.enter();
            this.lives = 5;
            //重置玩家位置
            this.player.x = 0;
            this.player.y = this.height - this.groundMargin - this.player.height;
            //如果不是首次游戏,重置后直接开始
            if(!this.isFirstGame){
                this.gameStarted = true;
                //隐藏开始游戏按钮
                const startBtn = document.getElementById('startBtn');
                if(startBtn) startBtn.style.display = 'none';
                //隐藏重新开始按钮
                const restartBtn = document.getElementById('restartBtn');
                if(restartBtn) restartBtn.style.display = 'none';
                //隐藏PC端提示信息
                const pcHint = document.getElementById('pcHint');
                if(pcHint) pcHint.style.display = 'none';
                //重新播放背景音乐
                if(this.backgroundMusic){
                    this.backgroundMusic.currentTime = 0;
                    this.backgroundMusic.play().catch(e => console.log('音频播放失败:', e));
                }
            } else {
                this.gameStarted = false;
                //显示开始按钮
                const startBtn = document.getElementById('startBtn');
                if(startBtn) startBtn.style.display = 'block';
                //隐藏重新开始按钮
                const restartBtn = document.getElementById('restartBtn');
                if(restartBtn) restartBtn.style.display = 'none';
            }
        }
        
        //开始游戏
        startGame(){
            this.gameStarted = true;
            this.isFirstGame = false;
            //隐藏开始游戏按钮
            const startBtn = document.getElementById('startBtn');
            if(startBtn) startBtn.style.display = 'none';
            //隐藏PC端提示信息
            const pcHint = document.getElementById('pcHint');
            if(pcHint) pcHint.style.display = 'none';
            //开始播放背景音乐
            if(this.backgroundMusic && this.soundEnabled){
                this.backgroundMusic.play().catch(e => console.log('音频播放失败:', e));
            }
        }
        
        //播放碰撞音效(支持重叠播放)
        playCollisionSound(){
            if(this.sound && this.soundEnabled){
                //克隆新的Audio对象,支持重叠播放
                const newSound = this.sound.cloneNode(true);
                newSound.volume = 0.3;
                newSound.play().catch(e => console.log('音效播放失败:', e));
            }
        }
        
        //切换音效开关
        toggleSound(){
            this.soundEnabled = !this.soundEnabled;
            if(this.soundEnabled){
                //开启音效
                this.backgroundMusic.play().catch(e => console.log('背景音乐播放失败:', e));
            } else {
                //关闭音效
                this.backgroundMusic.pause();
            }
        }
    }
    const game = new Game(canvas.width,canvas.height);
    
    //音效开关按钮
    const soundToggleButton = document.getElementById('soundToggle');
    soundToggleButton.addEventListener('click',function(){
        game.toggleSound();
        soundToggleButton.textContent = game.soundEnabled ? '🔊 音效: 开' : '🔇 音效: 关';
    });
    // console.log(game);
    // console.log(this.time)
    //上一个FPS时间
    let lastTime = 0;
    let isRunning = true; // 标记动画循环是否正在运行

    function animate(timeStamp){
        //上一针所花费时间
        const deltaTime = timeStamp - lastTime;
        //更新上一帧时间
        lastTime = timeStamp;
        //清理移动过的画布
        ctx.clearRect(0,0,canvas.width,canvas.height);
        game.draw(ctx);
        if(!game.gameOver){
            game.update(deltaTime);
            requestAnimationFrame(animate);
        } else {
            isRunning = false; // 游戏结束时停止循环
            //显示移动端重新开始按钮
            const restartBtn = document.getElementById('restartBtn');
            if(restartBtn) restartBtn.style.display = 'block';
        }
    }
    animate(0);

    // 监听动画重启（在input.js中调用）
    game.restartAnimation = function() {
        if(!isRunning && !this.gameOver) {
            isRunning = true;
            lastTime = performance.now();
            requestAnimationFrame(animate);
        }
    }
});