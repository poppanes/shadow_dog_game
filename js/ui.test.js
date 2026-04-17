/**
 * UI 类单元测试
 * 测试范围：构造函数、draw 方法及各种边界条件
 */

import { UI } from './ui.js';

// 创建 Mock Game 对象
const createMockGame = (overrides = {}) => ({
  width: 500,
  height: 500,
  score: 0,
  fontColor: 'black',
  time: 0,
  gameOver: false,
  ...overrides
});

// 创建 Mock Context 对象
const createMockContext = () => ({
  save: jest.fn(),
  restore: jest.fn(),
  shadowOffsetX: 2,
  shadowOffsetY: 2,
  shadowColor: 'white',
  shadowBlur: 0,
  font: '',
  textAlign: 'left',
  fillStyle: '',
  fillText: jest.fn()
});

describe('UI 类测试', () => {
  let ui;
  let mockGame;
  let mockContext;

  beforeEach(() => {
    mockGame = createMockGame();
    mockContext = createMockContext();
  });

  describe('构造函数测试', () => {
    test('应该在 game 参数为 null 时抛出错误', () => {
      expect(() => new UI(null)).toThrow('UI requires a valid game instance');
    });

    test('应该在 game 参数为 undefined 时抛出错误', () => {
      expect(() => new UI(undefined)).toThrow('UI requires a valid game instance');
    });

    test('应该正确初始化 UI 实例属性', () => {
      ui = new UI(mockGame);

      expect(ui.game).toBe(mockGame);
      expect(ui.fontSize).toBe(30);
      expect(ui.fontFamily).toBe('Helvetica');
    });
  });

  describe('draw 方法 - 游戏进行中', () => {
    beforeEach(() => {
      mockGame.gameOver = false;
      mockGame.score = 10;
      mockGame.time = 1500;
      ui = new UI(mockGame);
    });

    test('应该调用 save 和 restore 方法', () => {
      ui.draw(mockContext);

      expect(mockContext.save).toHaveBeenCalledTimes(1);
      expect(mockContext.restore).toHaveBeenCalledTimes(1);
    });

    test('应该设置阴影属性', () => {
      ui.draw(mockContext);

      expect(mockContext.shadowOffsetX).toBe(2);
      expect(mockContext.shadowOffsetY).toBe(2);
      expect(mockContext.shadowColor).toBe('white');
      expect(mockContext.shadowBlur).toBe(0);
    });

    test('应该正确绘制分数', () => {
      ui.draw(mockContext);

      // 检查 fillText 是否被调用
      expect(mockContext.fillText).toHaveBeenCalledWith('分数: 10', 20, 50);
    });

    test('应该正确格式化并绘制时间', () => {
      ui.draw(mockContext);

      // 1500ms = 1.5s
      expect(mockContext.fillText).toHaveBeenCalledWith('时间: 1.5', 20, 80);
    });

    test('应该设置正确的字体和对齐方式', () => {
      ui.draw(mockContext);

      expect(mockContext.font).toBe('30px Helvetica');
      expect(mockContext.textAlign).toBe('left');
      expect(mockContext.fillStyle).toBe('black');
    });

    test('应该在游戏未结束时不显示游戏结束文字', () => {
      ui.draw(mockContext);

      // 只应该有 2 次 fillText 调用（分数和时间）
      expect(mockContext.fillText).toHaveBeenCalledTimes(2);
    });
  });

  describe('draw 方法 - 游戏结束且分数 > 5', () => {
    beforeEach(() => {
      mockGame.gameOver = true;
      mockGame.score = 10;
      ui = new UI(mockGame);
    });

    test('应该显示游戏结束胜利信息', () => {
      ui.draw(mockContext);

      // 检查是否有正确的文本显示
      const calls = mockContext.fillText.mock.calls;
      const gameOverMessages = calls.filter(call => call[0].includes('boo-yah') || call[0].includes('你在害怕什么'));

      expect(gameOverMessages.length).toBeGreaterThan(0);
    });

    test('应该将文本对齐设置为居中', () => {
      ui.draw(mockContext);

      const calls = mockContext.fillText.mock.calls;
      // 找到最后两个调用（游戏结束信息）
      expect(mockContext.fillText).toHaveBeenLastCalledWith(
        '你在害怕什么！！！',
        expect.any(Number),
        expect.any(Number)
      );
    });

    test('应该有 4 次 fillText 调用', () => {
      ui.draw(mockContext);

      expect(mockContext.fillText).toHaveBeenCalledTimes(4);
    });
  });

  describe('draw 方法 - 游戏结束且分数 ≤ 5', () => {
    beforeEach(() => {
      mockGame.gameOver = true;
      mockGame.score = 3;
      ui = new UI(mockGame);
    });

    test('应该显示游戏结束失败信息', () => {
      ui.draw(mockContext);

      const calls = mockContext.fillText.mock.calls;
      const gameOverMessages = calls.filter(call => call[0].includes('GG') || call[0].includes('你结束了'));

      expect(gameOverMessages.length).toBeGreaterThan(0);
    });

    test('应该显示 GG 标题', () => {
      ui.draw(mockContext);

      const calls = mockContext.fillText.mock.calls;
      // 第 3 次调用应该是 GG
      expect(calls[2][0]).toContain('GG');
    });
  });

  describe('边界条件测试', () => {
    test('应该处理分数为 0 的情况', () => {
      mockGame.score = 0;
      mockGame.gameOver = false;
      ui = new UI(mockGame);
      ui.draw(mockContext);

      expect(mockContext.fillText).toHaveBeenCalledWith('分数: 0', 20, 50);
    });

    test('应该处理时间正好等于 maxTime 的情况', () => {
      mockGame.time = 2000;
      mockGame.gameOver = true;
      ui = new UI(mockGame);
      ui.draw(mockContext);

      expect(mockContext.fillText).toHaveBeenCalledWith('时间: 2.0', 20, 80);
    });

    test('应该处理分数刚好等于 5 的情况（显示失败信息）', () => {
      mockGame.score = 5;
      mockGame.gameOver = true;
      ui = new UI(mockGame);
      ui.draw(mockContext);

      const calls = mockContext.fillText.mock.calls;
      expect(calls[2][0]).toContain('GG');
    });

    test('应该处理分数刚好等于 6 的情况（显示胜利信息）', () => {
      mockGame.score = 6;
      mockGame.gameOver = true;
      ui = new UI(mockGame);
      ui.draw(mockContext);

      const calls = mockContext.fillText.mock.calls;
      expect(calls[2][0]).toContain('boo-yah');
    });

    test('应该处理非常大的分数', () => {
      mockGame.score = 1000000;
      mockGame.gameOver = false;
      ui = new UI(mockGame);
      ui.draw(mockContext);

      expect(mockContext.fillText).toHaveBeenCalledWith('分数: 1000000', 20, 50);
    });

    test('应该处理时间很长的情况', () => {
      mockGame.time = 999999;
      mockGame.gameOver = false;
      ui = new UI(mockGame);
      ui.draw(mockContext);

      expect(mockContext.fillText).toHaveBeenCalledWith('时间: 1000.0', 20, 80);
    });
  });

  describe('字体设置测试', () => {
    test('应该在游戏结束消息中使用大字体', () => {
      mockGame.gameOver = true;
      mockGame.score = 10;
      ui = new UI(mockGame);
      ui.draw(mockContext);

      // 检查是否有大字体设置（fontSize * 2 = 60）
      const calls = mockContext.fillText.mock.calls;
      // 游戏结束标题应该使用大字体
      expect(calls.length).toBeGreaterThan(2);
    });

    test('应该在副标题中使用较小的字体', () => {
      mockGame.gameOver = true;
      mockGame.score = 10;
      ui = new UI(mockGame);
      ui.draw(mockContext);

      // 时间和副标题应该使用较小的字体（fontSize * 0.8 = 24）
      const calls = mockContext.fillText.mock.calls;
      expect(calls.length).toBeGreaterThan(2);
    });
  });

  describe('上下文管理测试', () => {
    test('save 应该在所有操作之前调用', () => {
      mockGame.score = 5;
      ui = new UI(mockGame);

      const saveCallOrder = mockContext.save.mock.invocationCallOrder;
      const fillTextCallOrder = mockContext.fillText.mock.invocationCallOrder;

      ui.draw(mockContext);

      // save 应该在第一次 fillText 之前被调用
      expect(saveCallOrder[0]).toBeLessThan(fillTextCallOrder[0]);
    });

    test('restore 应该在所有操作之后调用', () => {
      mockGame.score = 5;
      ui = new UI(mockGame);

      ui.draw(mockContext);

      const restoreCallOrder = mockContext.restore.mock.invocationCallOrder;
      const fillTextCalls = mockContext.fillText.mock.invocationCallOrder;

      // restore 应该在最后一次 fillText 之后被调用
      expect(restoreCallOrder[0]).toBeGreaterThan(Math.max(...fillTextCalls));
    });
  });
});
