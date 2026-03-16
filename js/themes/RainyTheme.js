// js/themes/RainyTheme.js
import { BaseTheme } from './BaseTheme.js';

export class RainyTheme extends BaseTheme {
    constructor() {
        super('雨天');  // 调用父类构造函数，传入主题名
        
        // 云朵配置
        this.cloud = {
            main: '#d8e2ed',           // 主色 - 冷白
            shadow: '#b3c5d6',          // 阴影 - 中灰蓝
            highlight: '#f0f5fa',       // 高光 - 亮白
            opacity: 0.9,
            shadowOpacity: 0.7,
            highlightOpacity: 0.5
        };
        
        // 字符配置
        this.characters = {
            saturation: 80,
            lightness: 70
        };
        
        // 背景色
        this.backgroundColor = '#1a1a2e';
    }
    
    // 渲染前景：画乌云
    renderForeground(ctx, canvas, time) {
        const cloud = this.cloud;
        
        // 乌云位置（随时间浮动）
        const cloudBaseX = canvas.width / 2;
        const cloudBaseY = 80;
        const cloudX = cloudBaseX + Math.sin(time) * 6;
        const cloudY = cloudBaseY + Math.sin(time * 1.5) * 4;
        const pulse = 1 + Math.sin(time * 2) * 0.02;
        
        ctx.save();
        
        // 阴影效果
        ctx.shadowColor = 'rgba(0, 0, 0, 0.6)';
        ctx.shadowBlur = 25;
        ctx.shadowOffsetY = 8;
        
        // 脉动效果
        ctx.translate(cloudX, cloudY);
        ctx.scale(pulse, pulse);
        ctx.translate(-cloudX, -cloudY);
        
        // 主云朵
        ctx.fillStyle = cloud.main;
        ctx.globalAlpha = cloud.opacity;
        ctx.beginPath();
        ctx.arc(cloudX - 38, cloudY, 42, 0, Math.PI * 2);
        ctx.arc(cloudX, cloudY - 12, 48, 0, Math.PI * 2);
        ctx.arc(cloudX + 38, cloudY, 42, 0, Math.PI * 2);
        ctx.fill();
        
        // 阴影部分
        ctx.fillStyle = cloud.shadow;
        ctx.globalAlpha = cloud.shadowOpacity;
        ctx.beginPath();
        ctx.arc(cloudX - 18, cloudY - 28, 28, 0, Math.PI * 2);
        ctx.arc(cloudX + 22, cloudY - 22, 32, 0, Math.PI * 2);
        ctx.arc(cloudX - 45, cloudY - 10, 22, 0, Math.PI * 2);
        ctx.arc(cloudX + 45, cloudY - 5, 24, 0, Math.PI * 2);
        ctx.fill();
        
        // 高光
        ctx.fillStyle = cloud.highlight;
        ctx.globalAlpha = cloud.highlightOpacity;
        ctx.shadowBlur = 15;
        ctx.beginPath();
        ctx.arc(cloudX - 25, cloudY - 30, 15, 0, Math.PI * 2);
        ctx.arc(cloudX + 30, cloudY - 25, 18, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
    }
    
    // 创建雨滴粒子
    createParticle(key, canvas) {
        const charConfig = this.characters;
        
        return {
            char: key,
            // 从乌云区域落下
            x: (canvas.width / 2 - 60) + Math.random() * 120,
            y: 100 + Math.random() * 30,
            color: `hsl(${Math.random() * 360}, ${charConfig.saturation}%, ${charConfig.lightness}%)`,
            speed: 2 + Math.random() * 3,
            life: 1.0,
            rotation: Math.random() * 0.2 - 0.1,  // 轻微旋转
            fading: false
        };
    }
    
    // 更新粒子（雨滴下落）
    updateParticle(p, canvas, time) {
        p.y += p.speed;
        
        // 到底部开始淡出
        if (p.y > canvas.height - 30 && !p.fading) {
            p.fading = true;
        }
        
        if (p.fading) {
            p.life -= 0.01;
        }
        
        return p;
    }
    
    // 绘制粒子（雨滴带旋转效果）
    drawParticle(ctx, p) {
        ctx.save();
        ctx.globalAlpha = p.life;
        ctx.font = '24px "Monaco", "Consolas", monospace';
        ctx.fillStyle = p.color;
        
        // 如果有旋转角度，应用旋转
        if (p.rotation) {
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation);
            ctx.fillText(p.char, 0, 0);
        } else {
            ctx.fillText(p.char, p.x, p.y);
        }
        
        ctx.restore();
    }
}