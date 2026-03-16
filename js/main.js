// js/main.js
import { RainyTheme } from './themes/RainyTheme.js';
// 未来可以导入更多主题
// import { SpringTheme } from './themes/SpringTheme.js';

// ===== 主题注册表 =====
// 在这里列出所有可用的主题
const themeRegistry = {
    rainy: {
        name: '雨天',
        class: RainyTheme
    }
    // 未来添加新主题只需要在这里加一行：
    // spring: {
    //     name: '春花',
    //     class: SpringTheme
    // }
};

// ===== 全局状态 =====
let canvas, ctx;
let particles = [];
let time = 0;
let currentTheme = null;
let currentThemeId = 'rainy';

// ===== 初始化 =====
function init() {
    canvas = document.getElementById('canvas');
    if (!canvas) {
        console.error('找不到canvas元素！');
        return;
    }
    
    ctx = canvas.getContext('2d');
    
    // 设置画布可聚焦
    canvas.setAttribute('tabindex', 0);
    canvas.focus();
    
    // 加载默认主题
    loadTheme('rainy');
    
    // 创建主题切换按钮
    createThemeButtons();
    
    // 启动动画
    animate();
    
    console.log('KeyFlow 初始化完成');
}

// ===== 加载主题 =====
function loadTheme(themeId) {
    const themeInfo = themeRegistry[themeId];
    if (!themeInfo) {
        console.error(`未知主题: ${themeId}`);
        return;
    }
    
    // 直接实例化主题类
    currentTheme = new themeInfo.class();
    currentThemeId = themeId;
    
    // 清空现有粒子
    particles = [];
    
    console.log(`已加载主题: ${currentTheme.name}`);
    
    // 更新按钮激活状态
    updateActiveButton(themeId);
}

// ===== 键盘监听 =====
document.addEventListener('keydown', (event) => {
    // 如果还没有加载主题，或者按下的是功能键，忽略
    if (!currentTheme || event.key.length !== 1) return;
    
    // 让主题创建粒子
    const newParticle = currentTheme.createParticle(event.key, canvas);
    if (newParticle) {
        particles.push(newParticle);
    }
});

// ===== 动画循环 =====
function animate() {
    time += 0.03;
    
    // 清空画布
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    if (currentTheme) {
        // 1. 绘制背景（如果有设置背景色）
        if (currentTheme.backgroundColor) {
            ctx.fillStyle = currentTheme.backgroundColor;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        } else {
            // 默认背景色
            ctx.fillStyle = '#1a1a2e';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        
        // 2. 绘制前景元素（乌云、草地等）
        if (currentTheme.renderForeground) {
            currentTheme.renderForeground(ctx, canvas, time, particles);
        }
        
        // 3. 更新并绘制所有粒子
        for (let i = particles.length - 1; i >= 0; i--) {
            let p = particles[i];
            
            // 让主题更新粒子
            p = currentTheme.updateParticle(p, canvas, time);
            
            // 检查是否应该移除
            if (currentTheme.shouldRemoveParticle(p, canvas)) {
                particles.splice(i, 1);
                continue;
            }
            
            // 让主题绘制粒子
            currentTheme.drawParticle(ctx, p);
        }
    }
    
    requestAnimationFrame(animate);
}

// ===== 创建主题切换按钮 =====
function createThemeButtons() {
    const container = document.querySelector('.theme-switcher');
    if (!container) {
        console.warn('找不到.theme-switcher容器');
        return;
    }
    
    // 清空容器
    container.innerHTML = '';
    
    // 遍历注册表创建按钮
    Object.entries(themeRegistry).forEach(([id, info]) => {
        const button = document.createElement('button');
        button.textContent = info.name;
        button.dataset.theme = id;
        button.onclick = () => loadTheme(id);
        container.appendChild(button);
    });
}

// ===== 更新按钮激活状态 =====
function updateActiveButton(activeId) {
    const buttons = document.querySelectorAll('.theme-switcher button');
    buttons.forEach(btn => {
        if (btn.dataset.theme === activeId) {
            btn.style.background = 'rgba(80, 80, 120, 0.9)';
            btn.style.borderColor = '#a0a0d0';
            btn.style.fontWeight = 'bold';
        } else {
            btn.style.background = 'rgba(30, 30, 40, 0.8)';
            btn.style.borderColor = '#4a4a6a';
            btn.style.fontWeight = 'normal';
        }
    });
}

// ===== 处理画布点击自动聚焦 =====
canvas?.addEventListener('click', () => {
    canvas.focus();
});

// ===== 防止空格键滚动页面 =====
document.addEventListener('keydown', (e) => {
    if (e.key === ' ' && e.target === canvas) {
        e.preventDefault();
    }
});

// ===== 导出切换函数供HTML按钮使用 =====
window.switchTheme = loadTheme;

// 当页面完全加载后初始化
window.addEventListener('load', init);