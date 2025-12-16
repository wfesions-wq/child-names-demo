// 提示词生成器 - 儿童识字小报专用
class PromptGenerator {
    constructor() {
        // 基础模板
        this.template = `请生成一张儿童识字小报《{{主题/场景}}》，竖版 A4，学习小报版式，适合 5–9 岁孩子 认字与看图识物。

# 一、小报标题区（顶部）

**顶部居中大标题**：《{{标题}}》
* **风格**：十字小报 / 儿童学习报感
* **文本要求**：大字、醒目、卡通手写体、彩色描边
* **装饰**：周围添加与 {{主题/场景}} 相关的贴纸风装饰，颜色鲜艳

# 二、小报主体（中间主画面）

画面中心是一幅 **卡通插画风的「{{主题/场景}}」场景**：
* **整体气氛**：明亮、温暖、积极
* **构图**：物体边界清晰，方便对应文字，不要过于拥挤。

**场景分区与核心内容**
1.  **核心区域 A（主要对象）**：表现 {{主题/场景}} 的核心活动。
2.  **核心区域 B（配套设施）**：展示相关的工具或物品。
3.  **核心区域 C（环境背景）**：体现环境特征（如墙面、指示牌等）。

**主题人物**
* **角色**：1 位可爱卡通人物（职业/身份：与 {{主题/场景}} 匹配）。
* **动作**：正在进行与场景相关的自然互动。

# 三、必画物体与识字清单（Generated Content）

**请务必在画面中清晰绘制以下物体，并为其预留贴标签的位置：**

**1. 核心角色与设施：**
{{核心词汇}}

**2. 常见物品/工具：**
{{物品词汇}}

**3. 环境与装饰：**
{{环境词汇}}

*(注意：画面中的物体数量不限于此，但以上列表必须作为重点描绘对象)*

# 四、识字标注规则

对上述清单中的物体，贴上中文识字标签：
* **格式**：两行制（第一行拼音带声调，第二行简体汉字）。
* **样式**：彩色小贴纸风格，白底黑字或深色字，清晰可读。
* **排版**：标签靠近对应的物体，不遮挡主体。

# 五、画风参数
* **风格**：儿童绘本风 + 识字小报风
* **色彩**：高饱和、明快、温暖 (High Saturation, Warm Tone)
* **质量**：8k resolution, high detail, vector illustration style, clean lines.`;
    }

    /**
     * 根据主题和标题生成提示词
     * @param {string} theme - 主题代码
     * @param {string} title - 小报标题
     * @param {string} customTheme - 自定义主题名称（可选）
     * @returns {string} 生成的完整提示词
     */
    generatePrompt(theme, title, customTheme = null) {
        // 使用自定义主题名称或选定主题的显示名称
        const finalTheme = customTheme || this.getThemeDisplayName(theme);

        // 获取词汇数据
        const vocabData = getVocabularyByTheme(theme);

        // 格式化词汇部分
        const coreVocab = formatVocabularyForPrompt(vocabData.vocabulary.core);
        const itemsVocab = formatVocabularyForPrompt(vocabData.vocabulary.items);
        const envVocab = formatVocabularyForPrompt(vocabData.vocabulary.environment);

        // 替换模板中的占位符
        let prompt = this.template
            .replace(/\{\{主题\/场景\}\}/g, finalTheme)
            .replace(/\{\{标题\}\}/g, title)
            .replace(/\{\{核心词汇\}\}/g, coreVocab || `请根据${finalTheme}场景添加3-5个核心词汇`)
            .replace(/\{\{物品词汇\}\}/g, itemsVocab || `请根据${finalTheme}场景添加5-8个物品词汇`)
            .replace(/\{\{环境词汇\}\}/g, envVocab || `请根据${finalTheme}场景添加3-5个环境词汇`);

        return prompt;
    }

    /**
     * 为自定义主题生成通用提示词
     * @param {string} customTheme - 自定义主题名称
     * @param {string} title - 小报标题
     * @returns {string} 生成的提示词
     */
    generatePromptForCustomTheme(customTheme, title) {
        const prompt = this.template
            .replace(/\{\{主题\/场景\}\}/g, customTheme)
            .replace(/\{\{标题\}\}/g, title)
            .replace(/\{\{核心词汇\}\}/g, `请根据${customTheme}场景添加3-5个核心词汇`)
            .replace(/\{\{物品词汇\}\}/g, `请根据${customTheme}场景添加5-8个物品词汇`)
            .replace(/\{\{环境词汇\}\}/g, `请根据${customTheme}场景添加3-5个环境词汇`);

        return prompt;
    }

    /**
     * 获取主题的显示名称
     * @param {string} themeCode - 主题代码
     * @returns {string} 主题显示名称
     */
    getThemeDisplayName(themeCode) {
        const themeNames = {
            'supermarket': '超市',
            'hospital': '医院',
            'park': '公园',
            'school': '学校',
            'zoo': '动物园',
            'home': '家庭'
        };

        return themeNames[themeCode] || themeCode;
    }

    /**
     * 验证生成的提示词
     * @param {string} prompt - 待验证的提示词
     * @returns {object} 验证结果
     */
    validatePrompt(prompt) {
        const issues = [];

        // 检查是否包含必要的标记
        const requiredMarkers = ['《', '》', '# 一、', '# 二、', '# 三、', '# 四、', '# 五、'];
        requiredMarkers.forEach(marker => {
            if (!prompt.includes(marker)) {
                issues.push(`缺少必要的标记: ${marker}`);
            }
        });

        // 检查词汇部分
        if (!prompt.includes('核心词汇：') && !prompt.includes('请根据')) {
            issues.push('提示词中缺少词汇列表');
        }

        // 检查长度
        if (prompt.length < 500) {
            issues.push('提示词过短，可能不够详细');
        } else if (prompt.length > 10000) {
            issues.push('提示词过长，超过API限制');
        }

        return {
            isValid: issues.length === 0,
            issues: issues,
            length: prompt.length
        };
    }

    /**
     * 生成带参数的提示词变体
     * @param {string} theme - 主题代码
     * @param {string} title - 标题
     * @param {object} options - 选项参数
     * @returns {string} 生成的提示词
     */
    generatePromptWithOptions(theme, title, options = {}) {
        let prompt = this.generatePrompt(theme, title, options.customTheme);

        // 根据选项调整提示词
        if (options.simplified) {
            // 简化版本，减少细节要求
            prompt = prompt.replace(/8k resolution/g, '4k resolution');
            prompt = prompt.replace(/high detail/g, 'medium detail');
        }

        if (options.colorful) {
            // 增强色彩要求
            prompt = prompt.replace(/高饱和、明快、温暖/g, '非常鲜艳、彩虹色、儿童喜欢的亮色调');
        }

        if (options.detailed) {
            // 增加细节要求
            prompt = prompt.replace(/clean lines/g, '超精细线条，每个细节都要清晰');
        }

        return prompt;
    }

    /**
     * 获取主题相关的示例提示词
     * @param {string} theme - 主题代码
     * @returns {array} 示例提示词数组
     */
    getExamplePrompts(theme) {
        const examples = {
            'supermarket': [
                '《走进超市》- 展示儿童在超市购物的快乐场景',
                '《快乐购物》- 学习超市商品名称和购物流程',
                '《超市探险记》- 探索超市的不同区域和商品'
            ],
            'hospital': [
                '《爱心医院》- 了解医生护士的工作',
                '《医生护士好帮手》- 认识医疗设备和常用药品',
                '《健康小卫士》- 学习健康知识和卫生习惯'
            ],
            'park': [
                '《快乐公园》- 展示公园里的游乐设施',
                '《美丽的公园》- 认识公园里的花草树木',
                '《公园游玩记》- 学习公园里的安全规则'
            ]
        };

        return examples[theme] || ['请根据选定的主题创建教育性识字小报'];
    }
}

// 导出类供其他模块使用
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PromptGenerator;
}