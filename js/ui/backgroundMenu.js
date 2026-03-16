// js/ui/backgroundMenu.js
// 网页背景色管理模块

// ===== 预设颜色（按照你的顺序）=====
export const presetColors = [
    { name: '白雪', value: '#ffffff' },
    { name: '灰绿', value: '#d8e7eb' },
    { name: '浅蓝', value: '#e9faff' },
    { name: '明黄', value: '#ffffed' },
    { name: '淡绿', value: '#eefaee' },
    { name: '草绿', value: '#cce8cf' },
    { name: '红粉', value: '#fcefff' },
    { name: '仿墨水屏', value: '#c0d3d7' },
    { name: '米黄', value: '#f5f5dc' },
    { name: '茶色', value: '#d2b48c' },
    { name: '银色', value: '#c0c0c0' },
    { name: '浅黄', value: '#f5f1e8' },
    { name: '浅灰', value: '#d9e0e8' }
];

// ===== 默认颜色 =====
const DEFAULT_COLOR = '#0a0a1a';

export class BackgroundMenu {
    constructor() {
        this.colorPanel = null;
        this.bgColorBtn = null;
        this.currentColor = localStorage.getItem('keyflow_page_bg') || DEFAULT_COLOR;
        this.presetContainer = null;
        this.colorPicker = null;
        this.rInput = null;
        this.gInput = null;
        this.bInput = null;
        this.applyBtn = null;
        
        this.init();
    }
    
    // 初始化
    init() {
        // 获取DOM元素
        this.bgColorBtn = document.getElementById('bgColorBtn');
        this.colorPanel = document.getElementById('colorPanel');
        this.presetContainer = document.getElementById('presetColors');
        this.colorPicker = document.getElementById('colorPicker');
        this.rInput = document.getElementById('rInput');
        this.gInput = document.getElementById('gInput');
        this.bInput = document.getElementById('bInput');
        this.applyBtn = document.getElementById('applyColorBtn');
        
        // 如果没有找到必要元素，说明页面还没加载完成或者HTML结构不对
        if (!this.bgColorBtn || !this.colorPanel) {
            console.warn('BackgroundMenu: 必要的DOM元素未找到');
            return;
        }
        
        // 初始化预设颜色
        this.initPresetColors();
        
        // 加载保存的颜色
        this.loadSavedColor();
        
        // 绑定事件
        this.bindEvents();
    }
    
    // 初始化预设颜色按钮
    initPresetColors() {
        if (!this.presetContainer) return;
        
        this.presetContainer.innerHTML = '';
        presetColors.forEach(color => {
            const div = document.createElement('div');
            div.className = 'color-item';
            div.style.backgroundColor = color.value;
            div.title = color.name;
            if (color.value === this.currentColor) {
                div.classList.add('active');
            }
            
            // 使用箭头函数绑定this
            div.addEventListener('click', () => {
                this.setPageBackground(color.value);
                
                // 移除所有active类
                document.querySelectorAll('.color-item').forEach(item => {
                    item.classList.remove('active');
                });
                div.classList.add('active');
                
                // 同步颜色选择器
                if (this.colorPicker) {
                    this.colorPicker.value = color.value;
                }
                this.updateRgbInputs(color.value);
            });
            
            this.presetContainer.appendChild(div);
        });
    }
    
    // 设置网页背景色
    setPageBackground(color) {
        document.documentElement.style.setProperty('--page-bg', color);
        localStorage.setItem('keyflow_page_bg', color);
        this.currentColor = color;
    }
    
    // 更新RGB输入框（从十六进制）
    updateRgbInputs(hex) {
        if (!this.rInput || !this.gInput || !this.bInput) return;
        
        // 移除#号
        hex = hex.replace('#', '');
        // 解析RGB
        const r = parseInt(hex.substring(0, 2), 16);
        const g = parseInt(hex.substring(2, 4), 16);
        const b = parseInt(hex.substring(4, 6), 16);
        this.rInput.value = r;
        this.gInput.value = g;
        this.bInput.value = b;
    }
    
    // RGB转十六进制
    rgbToHex(r, g, b) {
        return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
    }
    
    // 加载保存的颜色
    loadSavedColor() {
        const saved = localStorage.getItem('keyflow_page_bg');
        if (saved) {
            this.setPageBackground(saved);
            if (this.colorPicker) {
                this.colorPicker.value = saved;
            }
            this.updateRgbInputs(saved);
            
            // 高亮对应的预设颜色
            document.querySelectorAll('.color-item').forEach(item => {
                if (item.style.backgroundColor === saved || 
                    this.rgbToHex(
                        parseInt(item.style.backgroundColor.split(',')[0].trim()), 
                        parseInt(item.style.backgroundColor.split(',')[1].trim()),
                        parseInt(item.style.backgroundColor.split(',')[2].trim())
                    ) === saved) {
                    item.classList.add('active');
                }
            });
        }
    }
    
    // 绑定事件
    bindEvents() {
        // 点击按钮切换面板显示/隐藏
        this.bgColorBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.colorPanel.classList.toggle('show');
        });
        
        // 点击其他地方关闭面板
        document.addEventListener('click', (e) => {
            if (!this.colorPanel.contains(e.target) && e.target !== this.bgColorBtn) {
                this.colorPanel.classList.remove('show');
            }
        });
        
        // 颜色选择器变化
        if (this.colorPicker) {
            this.colorPicker.addEventListener('input', (e) => {
                const color = e.target.value;
                this.updateRgbInputs(color);
            });
        }
        
        // RGB输入变化
        if (this.rInput && this.gInput && this.bInput) {
            [this.rInput, this.gInput, this.bInput].forEach(input => {
                input.addEventListener('input', () => {
                    const r = parseInt(this.rInput.value) || 0;
                    const g = parseInt(this.gInput.value) || 0;
                    const b = parseInt(this.bInput.value) || 0;
                    const hex = this.rgbToHex(
                        Math.min(255, Math.max(0, r)),
                        Math.min(255, Math.max(0, g)),
                        Math.min(255, Math.max(0, b))
                    );
                    if (this.colorPicker) {
                        this.colorPicker.value = hex;
                    }
                });
            });
        }
        
        // 应用自定义颜色
        if (this.applyBtn && this.colorPicker) {
            this.applyBtn.addEventListener('click', () => {
                const color = this.colorPicker.value;
                this.setPageBackground(color);
                
                // 移除所有预设的高亮
                document.querySelectorAll('.color-item').forEach(item => {
                    item.classList.remove('active');
                });
                
                // 关闭面板
                this.colorPanel.classList.remove('show');
            });
        }
    }
}

// 导出单例创建函数（可选）
export function createBackgroundMenu() {
    return new BackgroundMenu();
}