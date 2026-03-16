// js/themes/BaseTheme.js
// 主题基类：定义所有主题必须实现的方法

export class BaseTheme {
    constructor(name) {
        this.name = name;  // 主题名称
    }
    
    // 初始化主题（每个主题开始时调用）
    init(canvas) {
        console.log(`初始化主题: ${this.name}`);
        // 子类可以覆盖这个方法
    }
    
    // 渲染背景（画布清空后，画所有前景之前）
    renderBackground(ctx, canvas, time) {
        // 默认什么都不做，子类根据需要覆盖
    }
    
    // 渲染前景元素（如乌云、草地等，在粒子之前绘制）
    renderForeground(ctx, canvas, time, particles) {
        // 默认什么都不做，子类根据需要覆盖
    }
    
    // 创建新粒子（当用户按键时调用）
    createParticle(key, canvas) {
        // 默认实现：返回一个基础粒子
        return {
            char: key,
            x: canvas.width / 2,
            y: 50,
            color: '#ffffff',
            speed: 2,
            life: 1.0
        };
    }
    
    // 更新粒子（每帧调用）
    updateParticle(p, canvas, time) {
        // 默认行为：下落
        p.y += p.speed;
        return p;
    }
    
    // 绘制粒子
    drawParticle(ctx, p) {
        ctx.save();
        ctx.globalAlpha = p.life;
        ctx.font = '24px "Monaco", "Consolas", monospace';
        ctx.fillStyle = p.color;
        ctx.fillText(p.char, p.x, p.y);
        ctx.restore();
    }
    
    // 判断粒子是否应该被移除
    shouldRemoveParticle(p, canvas) {
        return p.life <= 0 || p.y > canvas.height + 50;
    }
}