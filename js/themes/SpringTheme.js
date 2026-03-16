// js/themes/SpringTheme.js
import { BaseTheme } from './BaseTheme.js';

export class SpringTheme extends BaseTheme {
    constructor() {
        super('春花');
        
        // 自己的配置
        this.grass = {
            color: '#3a5a3a',
            height: 50,
            waveSpeed: 0.1
        };
        
        this.flowers = {
            colors: ['#ffb7c5', '#ffd7b7', '#fff0b7', '#c5e0b7'],
            sizes: [20, 24, 28]
        };
    }
    
    renderForeground(ctx, canvas, time) {
        const grass = this.grass;
        
        // 画草地（带波浪效果）
        ctx.fillStyle = grass.color;
        ctx.beginPath();
        ctx.moveTo(0, canvas.height);
        
        for (let x = 0; x <= canvas.width; x += 20) {
            const wave = Math.sin(x * 0.02 + time * grass.waveSpeed) * 5;
            ctx.lineTo(x, canvas.height - grass.height + wave);
        }
        
        ctx.lineTo(canvas.width, canvas.height);
        ctx.lineTo(0, canvas.height);
        ctx.closePath();
        ctx.fill();
    }
    
    createParticle(key, canvas) {
        // 从草地升起花朵
        return {
            char: '🌸',  // 实际可以用 key，但画成花朵形状
            x: Math.random() * canvas.width,
            y: canvas.height - 50,
            color: this.flowers.colors[Math.floor(Math.random() * this.flowers.colors.length)],
            size: this.flowers.sizes[Math.floor(Math.random() * this.flowers.sizes.length)],
            speed: -1.5,  // 向上生长
            life: 1.0,
            sway: Math.random() * 0.1  // 左右摇摆幅度
        };
    }
    
    updateParticle(p, canvas, time) {
        // 花朵向上生长
        p.y += p.speed;
        
        // 左右摇摆
        p.x += Math.sin(time * 2 + p.y * 0.1) * p.sway;
        
        // 到达顶部开始凋谢
        if (p.y < 50) {
            p.life -= 0.01;
        }
        
        return p;
    }
    
    drawParticle(ctx, p) {
        ctx.save();
        ctx.globalAlpha = p.life;
        ctx.font = `${p.size}px "Segoe UI Emoji", "Apple Color Emoji", monospace`;
        ctx.fillStyle = p.color;
        ctx.fillText(p.char, p.x, p.y);
        ctx.restore();
    }
}