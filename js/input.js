export class InputHandler{
    constructor(game){
        this.game = game;
        this.keys=[];
        
        // 键盘事件监听
        window.addEventListener('keydown',e =>{
            this.handleKeyDown(e);
        })
        window.addEventListener('keyup',e =>{
            this.handleKeyUp(e);
        })
        
        // 触摸事件监听 - 移动端支持
        this.touchStartX = 0;
        this.touchStartY = 0;
        this.touchControlZone = 0.3; // 屏幕下方30%区域为控制区
        
        window.addEventListener('touchstart',e =>{
            this.handleTouchStart(e);
        },{passive: false})
        
        window.addEventListener('touchmove',e =>{
            this.handleTouchMove(e);
        },{passive: false})
        
        window.addEventListener('touchend',e =>{
            this.handleTouchEnd(e);
        },{passive: false})
        
        // 初始化虚拟按钮
        this.initMobileButtons();
    }
    
    initMobileButtons(){
        // 辅助函数：添加键
        const addKey = (key) => {
            if(this.keys.indexOf(key) === -1){
                this.keys.push(key);
            }
        };
        
        // 辅助函数：移除键
        const removeKey = (key) => {
            const index = this.keys.indexOf(key);
            if(index > -1) this.keys.splice(index, 1);
        };
        
        // 左移按钮
        const btnLeft = document.getElementById('btnLeft');
        if(btnLeft){
            // 触摸事件
            btnLeft.addEventListener('touchstart', (e) => {
                e.preventDefault();
                addKey('ArrowLeft');
            }, {passive: false});
            btnLeft.addEventListener('touchend', (e) => {
                e.preventDefault();
                removeKey('ArrowLeft');
            }, {passive: false});
            btnLeft.addEventListener('touchcancel', (e) => {
                removeKey('ArrowLeft');
            });
            // 鼠标事件（用于桌面测试）
            btnLeft.addEventListener('mousedown', (e) => {
                e.preventDefault();
                addKey('ArrowLeft');
            });
            btnLeft.addEventListener('mouseup', (e) => {
                removeKey('ArrowLeft');
            });
            btnLeft.addEventListener('mouseleave', (e) => {
                removeKey('ArrowLeft');
            });
        }
        
        // 右移按钮
        const btnRight = document.getElementById('btnRight');
        if(btnRight){
            btnRight.addEventListener('touchstart', (e) => {
                e.preventDefault();
                addKey('ArrowRight');
            }, {passive: false});
            btnRight.addEventListener('touchend', (e) => {
                e.preventDefault();
                removeKey('ArrowRight');
            }, {passive: false});
            btnRight.addEventListener('touchcancel', (e) => {
                removeKey('ArrowRight');
            });
            btnRight.addEventListener('mousedown', (e) => {
                e.preventDefault();
                addKey('ArrowRight');
            });
            btnRight.addEventListener('mouseup', (e) => {
                removeKey('ArrowRight');
            });
            btnRight.addEventListener('mouseleave', (e) => {
                removeKey('ArrowRight');
            });
        }
        
        // 跳跃按钮
        const btnUp = document.getElementById('btnUp');
        if(btnUp){
            btnUp.addEventListener('touchstart', (e) => {
                e.preventDefault();
                addKey('ArrowUp');
            }, {passive: false});
            btnUp.addEventListener('touchend', (e) => {
                e.preventDefault();
                removeKey('ArrowUp');
            }, {passive: false});
            btnUp.addEventListener('touchcancel', (e) => {
                removeKey('ArrowUp');
            });
            btnUp.addEventListener('mousedown', (e) => {
                e.preventDefault();
                addKey('ArrowUp');
            });
            btnUp.addEventListener('mouseup', (e) => {
                removeKey('ArrowUp');
            });
            btnUp.addEventListener('mouseleave', (e) => {
                removeKey('ArrowUp');
            });
        }
        
        // 攻击按钮
        const btnAction = document.getElementById('btnAction');
        if(btnAction){
            btnAction.addEventListener('touchstart', (e) => {
                e.preventDefault();
                addKey('Enter');
            }, {passive: false});
            btnAction.addEventListener('touchend', (e) => {
                e.preventDefault();
                removeKey('Enter');
            }, {passive: false});
            btnAction.addEventListener('touchcancel', (e) => {
                removeKey('Enter');
            });
            btnAction.addEventListener('mousedown', (e) => {
                e.preventDefault();
                addKey('Enter');
            });
            btnAction.addEventListener('mouseup', (e) => {
                removeKey('Enter');
            });
            btnAction.addEventListener('mouseleave', (e) => {
                removeKey('Enter');
            });
        }
        
        // 开始游戏按钮
        const startBtn = document.getElementById('startBtn');
        if(startBtn){
            startBtn.addEventListener('touchstart', (e) => {
                e.preventDefault();
                if(this.game.isFirstGame && !this.game.gameStarted){
                    if(this.game.startGame){
                        this.game.startGame();
                    }
                } else if(this.game.gameOver){
                    if(this.game.resetGame){
                        this.game.resetGame();
                        if(this.game.restartAnimation){
                            this.game.restartAnimation();
                        }
                    }
                }
            });
            startBtn.addEventListener('click', (e) => {
                if(this.game.isFirstGame && !this.game.gameStarted){
                    if(this.game.startGame){
                        this.game.startGame();
                    }
                } else if(this.game.gameOver){
                    if(this.game.resetGame){
                        this.game.resetGame();
                        if(this.game.restartAnimation){
                            this.game.restartAnimation();
                        }
                    }
                }
            });
        }

        // 重新开始按钮（移动端）
        const restartBtn = document.getElementById('restartBtn');
        if(restartBtn){
            restartBtn.addEventListener('touchstart', (e) => {
                e.preventDefault();
                if(this.game.gameOver && this.game.resetGame){
                    this.game.resetGame();
                    if(this.game.restartAnimation){
                        this.game.restartAnimation();
                    }
                }
            });
            restartBtn.addEventListener('click', (e) => {
                if(this.game.gameOver && this.game.resetGame){
                    this.game.resetGame();
                    if(this.game.restartAnimation){
                        this.game.restartAnimation();
                    }
                }
            });
        }
    }
    
    handleKeyDown(e){
        if(( e.key === 'ArrowDown' ||
             e.key === 'ArrowUp'   ||
             e.key === 'ArrowLeft' ||
             e.key === 'ArrowRight'||
             e.key === 'Enter'     ||
             e.key === 'w'         ||
             e.key === 's'         ||
             e.key === 'a'         ||
             e.key === 'd'         
        ) && this.keys.indexOf(e.key) === -1){
            this.keys.push(e.key);
        } else if(e.key === 'c') this.game.debug = !this.game.debug;//设置碰撞盒子关闭状态
        else if((e.key === 'q' || e.key === 'Q') && this.game.isFirstGame) {
            // Q键仅在首次游戏时开始游戏
            if(!this.game.gameStarted && !this.game.gameOver && this.game.startGame){
                this.game.startGame();
            }
        }
        else if(e.key === ' ' || e.code === 'Space') {
            // 游戏结束后按空格键重新开始
            if(this.game.gameOver && this.game.resetGame){
                this.game.resetGame();
                // 重启动画循环
                if(this.game.restartAnimation){
                    this.game.restartAnimation();
                }
            }
        }
    }
    
    handleKeyUp(e){
        if( e.key === 'ArrowDown' ||
            e.key === 'ArrowUp'   ||
            e.key === 'ArrowLeft' ||
            e.key === 'ArrowRight'||
            e.key === 'Enter'     ||
            e.key === 'w'         ||
            e.key === 's'         ||
            e.key === 'a'         ||
            e.key === 'd'         
        ){
            this.keys.splice(this.keys.indexOf(e.key),1);
        }
    }
    
    handleTouchStart(e){
        // 阻止默认行为，防止页面滚动
        e.preventDefault();
        
        const touch = e.touches[0];
        const screenWidth = window.innerWidth;
        const screenHeight = window.innerHeight;
        const controlZoneTop = screenHeight * (1 - this.touchControlZone);
        
        // 只在屏幕下半部分响应触摸
        if(touch.clientY < controlZoneTop){
            // 屏幕上半部分 - 开始游戏或攻击
            if(this.game.isFirstGame && !this.game.gameStarted){
                // 首次游戏，点击屏幕开始
                if(this.game.startGame){
                    this.game.startGame();
                }
            } else if(this.game.gameStarted && !this.game.gameOver){
                // 游戏进行中，点击屏幕攻击
                if(this.keys.indexOf('Enter') === -1){
                    this.keys.push('Enter');
                    // 延迟移除Enter键
                    setTimeout(() => {
                        const index = this.keys.indexOf('Enter');
                        if(index > -1) this.keys.splice(index, 1);
                    }, 100);
                }
            } else if(this.game.gameOver){
                // 游戏结束，点击屏幕重新开始
                if(this.game.resetGame){
                    this.game.resetGame();
                    if(this.game.restartAnimation){
                        this.game.restartAnimation();
                    }
                }
            }
            return;
        }
        
        this.touchStartX = touch.clientX;
        this.touchStartY = touch.clientY;
        
        // 根据触摸位置设置初始方向
        this.updateDirectionFromTouch(touch.clientX, touch.clientY, screenWidth, screenHeight);
    }
    
    handleTouchMove(e){
        e.preventDefault();
        
        if(e.touches.length === 0) return;
        
        const touch = e.touches[0];
        const screenWidth = window.innerWidth;
        const screenHeight = window.innerHeight;
        
        this.updateDirectionFromTouch(touch.clientX, touch.clientY, screenWidth, screenHeight);
    }
    
    handleTouchEnd(e){
        e.preventDefault();
        
        // 清除所有方向键
        const directions = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'w', 'a', 's', 'd'];
        directions.forEach(dir => {
            const index = this.keys.indexOf(dir);
            if(index > -1) this.keys.splice(index, 1);
        });
    }
    
    updateDirectionFromTouch(x, y, screenWidth, screenHeight){
        // 清除之前的方向键
        const horizontalDirs = ['ArrowLeft', 'ArrowRight', 'a', 'd'];
        const verticalDirs = ['ArrowUp', 'ArrowDown', 'w', 's'];
        
        // 根据屏幕区域判断方向
        const centerX = screenWidth / 2;
        const centerY = window.innerHeight * (1 - this.touchControlZone / 2);
        
        // 清除水平方向
        horizontalDirs.forEach(dir => {
            const index = this.keys.indexOf(dir);
            if(index > -1) this.keys.splice(index, 1);
        });
        
        // 清除垂直方向（除了跳跃和下蹲）
        verticalDirs.forEach(dir => {
            // 保留w作为跳跃，s作为下蹲
            if(dir !== 'w' && dir !== 's'){
                const index = this.keys.indexOf(dir);
                if(index > -1) this.keys.splice(index, 1);
            }
        });
        
        // 判断左右方向
        if(x < centerX - 30){
            // 屏幕左侧 - 左移
            this.keys.push('ArrowLeft');
        } else if(x > centerX + 30){
            // 屏幕右侧 - 右移
            this.keys.push('ArrowRight');
        }
        
        // 判断上下方向
        if(y > centerY + 30){
            // 屏幕下方 - 下蹲/下移
            if(this.keys.indexOf('ArrowDown') === -1){
                this.keys.push('ArrowDown');
            }
        }
    }
}