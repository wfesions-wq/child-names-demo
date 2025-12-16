// 主应用逻辑 - 儿童识字小报生成器
class PosterGeneratorApp {
    constructor() {
        this.apiKey = null;
        this.promptGenerator = new PromptGenerator();
        this.nanoAPI = null;
        this.currentTaskId = null;
        this.progressInterval = null;

        this.initializeElements();
        this.bindEvents();
        this.loadSavedApiKey();
        this.checkApiKeys();
    }

    /**
     * 初始化页面元素引用
     */
    initializeElements() {
        // 表单元素
        this.form = document.getElementById('poster-form');
        this.themeSelect = document.getElementById('theme');
        this.customThemeInput = document.getElementById('custom-theme');
        this.titleInput = document.getElementById('title');

        // 标题建议元素
        this.titleSuggestions = document.getElementById('title-suggestions');
        this.suggestionButtons = document.querySelector('.suggestion-buttons');

        // 配置元素
        this.aspectRatioSelect = document.getElementById('aspect-ratio');
        this.resolutionSelect = document.getElementById('resolution');

        // API Key 元素
        this.apiKeyInput = document.getElementById('api-key');
        this.toggleApiKeyBtn = document.getElementById('toggle-api-key');

        // 页面区域元素
        this.inputSection = document.getElementById('input-section');
        this.configSection = document.getElementById('config-section');
        this.apiSection = document.getElementById('api-section');
        this.loadingSection = document.getElementById('loading-section');
        this.resultSection = document.getElementById('result-section');

        // 结果元素
        this.generatedImage = document.getElementById('generated-image');
        this.downloadBtn = document.getElementById('download-btn');
        this.regenerateBtn = document.getElementById('regenerate-btn');
        this.newPosterBtn = document.getElementById('new-poster-btn');

        // 加载元素
        this.progressFill = document.querySelector('.progress-fill');
        this.progressText = document.querySelector('.progress-text');
    }

    /**
     * 绑定事件监听器
     */
    bindEvents() {
        // 表单提交
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.generatePoster();
        });

        // 主题选择变化
        this.themeSelect.addEventListener('change', () => {
            this.handleThemeChange();
        });

        // 标题输入变化
        this.titleInput.addEventListener('input', () => {
            this.handleTitleInput();
        });

        // API Key 显示/隐藏切换
        this.toggleApiKeyBtn.addEventListener('click', () => {
            this.toggleApiKeyVisibility();
        });

        // API Key 保存
        this.apiKeyInput.addEventListener('change', () => {
            this.saveApiKey();
        });

        // 结果按钮事件
        this.downloadBtn.addEventListener('click', () => this.downloadImage());
        this.regenerateBtn.addEventListener('click', () => this.regeneratePoster());
        this.newPosterBtn.addEventListener('click', () => this.showInputSection());
    }

    /**
     * 处理主题选择变化
     */
    handleThemeChange() {
        const selectedTheme = this.themeSelect.value;

        // 显示或隐藏自定义主题输入框
        if (selectedTheme === 'custom') {
            this.customThemeInput.style.display = 'block';
            this.customThemeInput.required = true;
            this.hideTitleSuggestions();
        } else {
            this.customThemeInput.style.display = 'none';
            this.customThemeInput.required = false;
            this.customThemeInput.value = '';

            // 显示标题建议
            if (selectedTheme) {
                this.showTitleSuggestions(selectedTheme);
            } else {
                this.hideTitleSuggestions();
            }
        }
    }

    /**
     * 处理标题输入
     */
    handleTitleInput() {
        if (this.titleInput.value.trim()) {
            this.hideTitleSuggestions();
        }
    }

    /**
     * 显示标题建议
     * @param {string} theme - 主题代码
     */
    showTitleSuggestions(theme) {
        const titles = getThemeTitles(theme);

        if (titles.length === 0) {
            this.hideTitleSuggestions();
            return;
        }

        this.suggestionButtons.innerHTML = '';
        titles.forEach(title => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'suggestion-btn';
            btn.textContent = title;
            btn.addEventListener('click', () => {
                this.titleInput.value = title;
                this.hideTitleSuggestions();
            });
            this.suggestionButtons.appendChild(btn);
        });

        this.titleSuggestions.style.display = 'block';
    }

    /**
     * 隐藏标题建议
     */
    hideTitleSuggestions() {
        this.titleSuggestions.style.display = 'none';
    }

    /**
     * 切换 API Key 可见性
     */
    toggleApiKeyVisibility() {
        if (this.apiKeyInput.type === 'password') {
            this.apiKeyInput.type = 'text';
            this.toggleApiKeyBtn.textContent = '隐藏';
        } else {
            this.apiKeyInput.type = 'password';
            this.toggleApiKeyBtn.textContent = '显示';
        }
    }

    /**
     * 检查 API Keys 配置
     */
    checkApiKeys() {
        if (!this.apiKey) {
            this.showMessage('请先配置 Nano Banana Pro API Key', 'warning');
        }
    }

    /**
     * 生成识字小报
     */
    async generatePoster() {
        // 验证 API Key
        if (!this.apiKey) {
            this.showMessage('请先配置 API Key', 'error');
            this.apiKeyInput.focus();
            return;
        }

        // 获取表单数据
        const theme = this.themeSelect.value;
        const customTheme = this.customThemeInput.value.trim();
        const title = this.titleInput.value.trim();

        if (!title) {
            this.showMessage('请输入小报标题', 'error');
            this.titleInput.focus();
            return;
        }

        if (!theme && !customTheme) {
            this.showMessage('请选择或输入主题', 'error');
            this.themeSelect.focus();
            return;
        }

        // 初始化 API
        if (!this.nanoAPI) {
            this.nanoAPI = new NanoBananaAPI(this.apiKey);
        }

        // 显示加载界面
        this.showLoadingSection();

        try {
            // 生成提示词
            const prompt = customTheme
                ? this.promptGenerator.generatePromptForCustomTheme(customTheme, title)
                : this.promptGenerator.generatePrompt(theme, title);

            console.log('生成的提示词:', prompt);

            // 获取配置
            const options = {
                aspectRatio: this.aspectRatioSelect.value,
                resolution: this.resolutionSelect.value,
                outputFormat: 'png'
            };

            // 开始生成
            const result = await this.nanoAPI.generateImage(prompt, options);
            this.displayResult(result);

        } catch (error) {
            console.error('生成失败:', error);
            this.showError(error.error || error.message || '生成失败，请重试');
        }
    }

    /**
     * 显示加载界面
     */
    showLoadingSection() {
        this.inputSection.classList.add('hidden');
        this.configSection.classList.add('hidden');
        this.apiSection.classList.add('hidden');
        this.resultSection.classList.add('hidden');
        this.loadingSection.classList.remove('hidden');

        // 重置进度
        this.updateProgress(0, '正在创建任务...');

        // 模拟进度更新
        this.startProgressAnimation();
    }

    /**
     * 开始进度动画
     */
    startProgressAnimation() {
        let progress = 0;
        this.progressInterval = setInterval(() => {
            progress += Math.random() * 20;
            if (progress > 85) progress = 85;

            let message = '正在创建任务...';
            if (progress > 25) {
                message = '正在生成图像...';
            }
            if (progress > 60) {
                message = '即将完成...';
            }

            this.updateProgress(progress, message);
        }, 1000);
    }

    /**
     * 更新进度
     * @param {number} percent - 进度百分比
     * @param {string} text - 进度文本
     */
    updateProgress(percent, text) {
        this.progressFill.style.width = `${percent}%`;
        this.progressText.textContent = text;
    }

    /**
     * 显示结果界面
     */
    showResultSection() {
        this.loadingSection.classList.add('hidden');
        this.resultSection.classList.remove('hidden');

        // 完成进度
        if (this.progressInterval) {
            clearInterval(this.progressInterval);
        }
        this.updateProgress(100, '生成完成！');
    }

    /**
     * 显示生成结果
     * @param {object} result - 生成结果
     */
    displayResult(result) {
        this.showResultSection();

        // 显示生成的图片
        this.generatedImage.src = result.imageUrl;
        this.generatedImage.onload = () => {
            console.log('图片加载成功');
            this.downloadBtn.disabled = false;
        };

        this.generatedImage.onerror = () => {
            this.showError('图片加载失败，请重试');
        };

        // 保存生成历史
        this.saveGenerationHistory(result);
    }

    /**
     * 显示错误信息
     * @param {string} message - 错误消息
     */
    showError(message) {
        this.showMessage(`错误：${message}`, 'error');
        this.showInputSection();
    }

    /**
     * 显示输入界面
     */
    showInputSection() {
        this.loadingSection.classList.add('hidden');
        this.resultSection.classList.add('hidden');
        this.inputSection.classList.remove('hidden');
        this.configSection.classList.remove('hidden');
        this.apiSection.classList.remove('hidden');

        // 重置表单
        this.form.reset();
        this.hideTitleSuggestions();
    }

    /**
     * 下载图片
     */
    async downloadImage() {
        if (!this.generatedImage.src) return;

        try {
            // 获取图片数据
            const response = await fetch(this.generatedImage.src);
            const blob = await response.blob();

            // 创建下载链接
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `识字小报_${this.titleInput.value}_${Date.now()}.png`;
            link.target = '_blank';

            // 触发下载
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            // 清理URL
            window.URL.revokeObjectURL(url);

        } catch (error) {
            console.error('下载失败:', error);
            // 备用方案：在新窗口打开图片
            window.open(this.generatedImage.src, '_blank');
        }
    }

    /**
     * 重新生成
     */
    regeneratePoster() {
        this.generatePoster();
    }

    /**
     * 保存 API Key
     */
    saveApiKey() {
        const apiKey = this.apiKeyInput.value.trim();
        if (apiKey) {
            this.apiKey = apiKey;
            localStorage.setItem('nano_banana_api_key', apiKey);
            if (this.nanoAPI) {
                this.nanoAPI.setApiKey(apiKey);
            }
            this.showMessage('API Key 已保存', 'success');
        }
    }

    /**
     * 加载保存的 API Key
     */
    loadSavedApiKey() {
        const savedKey = localStorage.getItem('nano_banana_api_key');
        if (savedKey) {
            this.apiKey = savedKey;
            this.apiKeyInput.value = savedKey;
        }
    }

    /**
     * 显示消息
     * @param {string} message - 消息内容
     * @param {string} type - 消息类型
     */
    showMessage(message, type = 'info') {
        // 创建消息元素
        const messageDiv = document.createElement('div');
        messageDiv.className = `message message-${type}`;
        messageDiv.textContent = message;

        // 设置样式
        Object.assign(messageDiv.style, {
            position: 'fixed',
            top: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            padding: '12px 24px',
            borderRadius: '8px',
            fontSize: '14px',
            fontWeight: '500',
            zIndex: '9999',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            animation: 'slideDown 0.3s ease'
        });

        // 设置颜色
        switch (type) {
            case 'success':
                messageDiv.style.background = '#d4edda';
                messageDiv.style.color = '#155724';
                messageDiv.style.border = '1px solid #c3e6cb';
                break;
            case 'error':
                messageDiv.style.background = '#f8d7da';
                messageDiv.style.color = '#721c24';
                messageDiv.style.border = '1px solid #f5c6cb';
                break;
            case 'warning':
                messageDiv.style.background = '#fff3cd';
                messageDiv.style.color = '#856404';
                messageDiv.style.border = '1px solid #ffeaa7';
                break;
            default:
                messageDiv.style.background = '#d1ecf1';
                messageDiv.style.color = '#0c5460';
                messageDiv.style.border = '1px solid #bee5eb';
        }

        // 添加到页面
        document.body.appendChild(messageDiv);

        // 自动移除
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.style.animation = 'slideUp 0.3s ease';
                setTimeout(() => {
                    document.body.removeChild(messageDiv);
                }, 300);
            }
        }, 3000);
    }

    /**
     * 保存生成历史
     * @param {object} result - 生成结果
     */
    saveGenerationHistory(result) {
        try {
            const history = JSON.parse(localStorage.getItem('generation_history') || '[]');
            history.unshift({
                title: this.titleInput.value,
                theme: this.themeSelect.value,
                customTheme: this.customThemeInput.value,
                imageUrl: result.imageUrl,
                timestamp: new Date().toISOString(),
                taskId: result.taskId
            });

            // 限制历史记录数量
            if (history.length > 10) {
                history.splice(10);
            }

            localStorage.setItem('generation_history', JSON.stringify(history));
        } catch (error) {
            console.error('保存历史记录失败:', error);
        }
    }
}

// 添加动画样式
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translate(-50%, -20px);
        }
        to {
            opacity: 1;
            transform: translate(-50%, 0);
        }
    }

    @keyframes slideUp {
        from {
            opacity: 1;
            transform: translate(-50%, 0);
        }
        to {
            opacity: 0;
            transform: translate(-50%, -20px);
        }
    }
`;
document.head.appendChild(style);

// 初始化应用
document.addEventListener('DOMContentLoaded', () => {
    const app = new PosterGeneratorApp();

    // 将应用实例暴露到全局，便于调试
    window.posterApp = app;
});