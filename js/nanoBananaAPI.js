// Nano Banana Pro API 集成模块
class NanoBananaAPI {
    constructor(apiKey = null) {
        this.apiKey = apiKey;
        this.baseUrl = 'https://api.kie.ai/api/v1/jobs';
        this.pollingInterval = 3000; // 3秒轮询间隔
        this.maxPollingAttempts = 60; // 最大轮询次数（3分钟）
        this.requestTimeout = 30000; // 请求超时时间（30秒）
    }

    /**
     * 设置 API Key
     * @param {string} apiKey - API 密钥
     */
    setApiKey(apiKey) {
        this.apiKey = apiKey;
    }

    /**
     * 验证 API Key 格式
     * @param {string} apiKey - API 密钥
     * @returns {boolean} 是否有效
     */
    validateApiKey(apiKey) {
        if (!apiKey || typeof apiKey !== 'string') {
            return false;
        }
        // 假设 API Key 是一个非空字符串
        return apiKey.trim().length > 0;
    }

    /**
     * 创建新的图像生成任务
     * @param {string} prompt - 生成提示词
     * @param {object} options - 生成选项
     * @returns {Promise<string>} 任务ID
     */
    async createTask(prompt, options = {}) {
        // 验证 API Key
        if (!this.validateApiKey(this.apiKey)) {
            throw new Error('无效的 API Key，请检查您的配置');
        }

        // 验证提示词
        if (!prompt || prompt.trim().length === 0) {
            throw new Error('提示词不能为空');
        }

        // 构建请求体
        const requestBody = {
            model: 'nano-banana-pro',
            input: {
                prompt: prompt.trim(),
                image_input: [],
                aspect_ratio: options.aspectRatio || '3:4',
                resolution: options.resolution || '2K',
                output_format: options.outputFormat || 'png'
            },
            callBackUrl: options.callbackUrl || null
        };

        // 验证提示词长度
        if (requestBody.input.prompt.length > 10000) {
            throw new Error('提示词过长，最多支持10000个字符');
        }

        try {
            const response = await fetch(`${this.baseUrl}/createTask`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.apiKey}`
                },
                body: JSON.stringify(requestBody),
                signal: AbortSignal.timeout(this.requestTimeout)
            });

            if (!response.ok) {
                const errorData = await this.parseErrorResponse(response);
                throw new Error(`创建任务失败: ${errorData.message || response.statusText}`);
            }

            const data = await response.json();

            if (data.code !== 200) {
                throw new Error(`API 错误: ${data.msg || '未知错误'}`);
            }

            if (!data.data || !data.data.taskId) {
                throw new Error('API 响应格式错误：缺少任务ID');
            }

            return data.data.taskId;

        } catch (error) {
            if (error.name === 'AbortError') {
                throw new Error('请求超时，请检查网络连接');
            }
            console.error('创建任务失败:', error);
            throw error;
        }
    }

    /**
     * 查询任务状态
     * @param {string} taskId - 任务ID
     * @returns {Promise<object>} 任务状态数据
     */
    async queryTask(taskId) {
        if (!taskId) {
            throw new Error('任务ID不能为空');
        }

        try {
            const response = await fetch(`${this.baseUrl}/recordInfo?taskId=${taskId}`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${this.apiKey}`
                },
                signal: AbortSignal.timeout(this.requestTimeout)
            });

            if (!response.ok) {
                const errorData = await this.parseErrorResponse(response);
                throw new Error(`查询任务失败: ${errorData.message || response.statusText}`);
            }

            const data = await response.json();

            if (data.code !== 200) {
                throw new Error(`API 错误: ${data.msg || '未知错误'}`);
            }

            return data.data;

        } catch (error) {
            if (error.name === 'AbortError') {
                throw new Error('请求超时，请检查网络连接');
            }
            console.error('查询任务失败:', error);
            throw error;
        }
    }

    /**
     * 轮询任务完成状态
     * @param {string} taskId - 任务ID
     * @param {function} onProgress - 进度回调函数
     * @param {function} onComplete - 完成回调函数
     * @param {function} onError - 错误回调函数
     */
    async pollForCompletion(taskId, onProgress, onComplete, onError) {
        let attempts = 0;
        let lastState = null;

        const poll = async () => {
            try {
                attempts++;

                const taskData = await this.queryTask(taskId);
                lastState = taskData.state;

                // 调用进度回调
                if (onProgress) {
                    onProgress(taskData, attempts);
                }

                // 检查任务是否完成
                if (taskData.state === 'success') {
                    let result = null;

                    try {
                        result = JSON.parse(taskData.resultJson || '{}');
                    } catch (e) {
                        throw new Error('解析结果数据失败');
                    }

                    if (!result.resultUrls || !Array.isArray(result.resultUrls) || result.resultUrls.length === 0) {
                        throw new Error('生成结果中没有图片URL');
                    }

                    if (onComplete) {
                        onComplete({
                            imageUrl: result.resultUrls[0],
                            allUrls: result.resultUrls,
                            taskData: taskData,
                            costTime: taskData.costTime,
                            completeTime: taskData.completeTime
                        });
                    }
                    return;

                } else if (taskData.state === 'fail') {
                    const error = new Error(taskData.failMsg || '任务执行失败');
                    error.code = taskData.failCode;

                    if (onError) {
                        onError(error, taskData);
                    }
                    return;
                }

                // 检查是否超过最大轮询次数
                if (attempts >= this.maxPollingAttempts) {
                    const error = new Error(`任务超时: 已轮询 ${attempts} 次，仍未完成`);
                    if (onError) {
                        onError(error, taskData);
                    }
                    return;
                }

                // 继续轮询
                setTimeout(poll, this.pollingInterval);

            } catch (error) {
                console.error('轮询错误:', error);
                if (onError) {
                    onError(error);
                }
            }
        };

        // 开始轮询
        poll();
    }

    /**
     * 生成图像（完整流程）
     * @param {string} prompt - 提示词
     * @param {object} options - 生成选项
     * @returns {Promise<object>} 生成结果
     */
    async generateImage(prompt, options = {}) {
        return new Promise((resolve, reject) => {
            let taskData = null;

            const onProgress = (data, attempts) => {
                taskData = data;
                // 可以在这里记录进度日志
                console.log(`任务进度: ${data.taskId} - 状态: ${data.state}, 尝试次数: ${attempts}`);
            };

            const onComplete = (result) => {
                resolve({
                    ...result,
                    prompt: prompt,
                    taskId: taskData.taskId,
                    createdAt: new Date().toISOString()
                });
            };

            const onError = (error, errorTaskData) => {
                reject({
                    error: error,
                    taskData: errorTaskData || taskData,
                    prompt: prompt
                });
            };

            // 开始生成流程
            this.createTask(prompt, options)
                .then(taskId => {
                    this.pollForCompletion(taskId, onProgress, onComplete, onError);
                })
                .catch(error => {
                    reject({ error: error, prompt: prompt });
                });
        });
    }

    /**
     * 解析错误响应
     * @param {Response} response - 响应对象
     * @returns {Promise<object>} 错误数据
     */
    async parseErrorResponse(response) {
        try {
            const data = await response.json();
            return {
                code: data.code,
                message: data.msg || data.message || '未知错误',
                details: data
            };
        } catch (e) {
            return {
                code: response.status,
                message: response.statusText || '网络错误',
                details: null
            };
        }
    }

    /**
     * 获取API使用统计
     * 注意：这个功能需要根据实际API文档实现
     * @returns {Promise<object>} 使用统计
     */
    async getUsageStats() {
        // 这里需要根据实际的API文档实现
        throw new Error('功能未实现：需要API文档支持');
    }

    /**
     * 取消正在执行的任务
     * @param {string} taskId - 任务ID
     * @returns {Promise<boolean>} 是否成功取消
     */
    async cancelTask(taskId) {
        // 这里需要根据实际的API文档实现
        throw new Error('功能未实现：需要API文档支持');
    }
}

// 导出类供其他模块使用
if (typeof module !== 'undefined' && module.exports) {
    module.exports = NanoBananaAPI;
}