// 主题词汇数据库 - 儿童识字小报专用
const VOCABULARY_DATABASE = {
    // 超市主题
    supermarket: {
        titles: [
            '《走进超市》',
            '《快乐购物》',
            '《超市探险记》'
        ],
        vocabulary: {
            core: [
                { chinese: "收银员", pinyin: "shōu yín yuán" },
                { chinese: "货架", pinyin: "huò jià" },
                { chinese: "购物车", pinyin: "gòu wù chē" },
                { chinese: "收银台", pinyin: "shōu yín tái" },
                { chinese: "顾客", pinyin: "gù kè" }
            ],
            items: [
                { chinese: "苹果", pinyin: "píng guǒ" },
                { chinese: "牛奶", pinyin: "niú nǎi" },
                { chinese: "面包", pinyin: "miàn bāo" },
                { chinese: "鸡蛋", pinyin: "jī dàn" },
                { chinese: "香蕉", pinyin: "xiāng jiāo" },
                { chinese: "橙子", pinyin: "chéng zi" },
                { chinese: "饼干", pinyin: "bǐng gān" },
                { chinese: "酸奶", pinyin: "suān nǎi" },
                { chinese: "巧克力", pinyin: "qiǎo kè lì" },
                { chinese: "果汁", pinyin: "guǒ zhī" }
            ],
            environment: [
                { chinese: "出口", pinyin: "chū kǒu" },
                { chinese: "入口", pinyin: "rù kǒu" },
                { chinese: "优惠券", pinyin: "yōu huì juàn" },
                { chinese: "标签", pinyin: "biāo qiān" },
                { chinese: "购物篮", pinyin: "gòu wù lán" }
            ]
        }
    },

    // 医院主题
    hospital: {
        titles: [
            '《爱心医院》',
            '《医生护士好帮手》',
            '《健康小卫士》'
        ],
        vocabulary: {
            core: [
                { chinese: "医生", pinyin: "yī shēng" },
                { chinese: "护士", pinyin: "hù shi" },
                { chinese: "病人", pinyin: "bìng rén" },
                { chinese: "病床", pinyin: "bìng chuáng" },
                { chinese: "药房", pinyin: "yào fáng" }
            ],
            items: [
                { chinese: "听诊器", pinyin: "tīng zhěn qì" },
                { chinese: "体温计", pinyin: "tǐ wēn jì" },
                { chinese: "药片", pinyin: "yào piàn" },
                { chinese: "绷带", pinyin: "bēng dài" },
                { chinese: "口罩", pinyin: "kǒu zhào" },
                { chinese: "针筒", pinyin: "zhēn tǒng" },
                { chinese: "轮椅", pinyin: "lún yǐ" },
                { chinese: "点滴", pinyin: "diǎn dī" },
                { chinese: "手术刀", pinyin: "shǒu shù dāo" },
                { chinese: "药水", pinyin: "yào shuí" }
            ],
            environment: [
                { chinese: "候诊室", pinyin: "hòu zhěn shì" },
                { chinese: "手术室", pinyin: "shǒu shù shì" },
                { chinese: "走廊", pinyin: "zǒu láng" },
                { chinese: "酒精", pinyin: "jǐng jiǔ" },
                { chinese: "棉球", pinyin: "mián qiú" }
            ]
        }
    },

    // 公园主题
    park: {
        titles: [
            '《快乐公园》',
            '《美丽的公园》',
            '《公园游玩记》'
        ],
        vocabulary: {
            core: [
                { chinese: "滑梯", pinyin: "huá tī" },
                { chinese: "秋千", pinyin: "qiū qiān" },
                { chinese: "长椅", pinyin: "cháng yǐ" },
                { chinese: "花坛", pinyin: "huā tán" },
                { chinese: "喷泉", pinyin: "pēn quán" }
            ],
            items: [
                { chinese: "气球", pinyin: "qì qiú" },
                { chinese: "风筝", pinyin: "fēng zheng" },
                { chinese: "球", pinyin: "qiú" },
                { chinese: "自行车", pinyin: "zì xíng chē" },
                { chinese: "野餐垫", pinyin: "yě cān diàn" },
                { chinese: "书包", pinyin: "shū bāo" },
                { chinese: "水壶", pinyin: "shuǐ hú" },
                { chinese: "太阳镜", pinyin: "tài yáng jìng" },
                { chinese: "玩具", pinyin: "wán jù" },
                { chinese: "相机", pinyin: "xiàng jī" }
            ],
            environment: [
                { chinese: "小路", pinyin: "xiǎo lù" },
                { chinese: "树木", pinyin: "shù mù" },
                { chinese: "草坪", pinyin: "cǎo píng" },
                { chinese: "垃圾桶", pinyin: "lā jī tǒng" },
                { chinese: "路灯", pinyin: "lù dēng" }
            ]
        }
    },

    // 学校主题
    school: {
        titles: [
            '《快乐学校》',
            '《我们的校园》',
            '《学习真有趣》'
        ],
        vocabulary: {
            core: [
                { chinese: "老师", pinyin: "lǎo shī" },
                { chinese: "学生", pinyin: "xué sheng" },
                { chinese: "黑板", pinyin: "hēi bǎn" },
                { chinese: "课桌", pinyin: "kè zhuō" },
                { chinese: "书本", pinyin: "shū běn" }
            ],
            items: [
                { chinese: "铅笔", pinyin: "qiān bǐ" },
                { chinese: "字典", pinyin: "zì diǎn" },
                { chinese: "文具盒", pinyin: "wén jù hé" },
                { chinese: "笔袋", pinyin: "bǐ dài" },
                { chinese: "橡皮", pinyin: "xiàng pí" },
                { chinese: "图画纸", pinyin: "tú huà zhǐ" },
                { chinese: "颜色", pinyin: "yán sè" },
                { chinese: "书包", pinyin: "shū bāo" },
                { chinese: "水壶", pinyin: "shuǐ hú" },
                { chinese: "作业本", pinyin: "zuò yè běn" }
            ],
            environment: [
                { chinese: "教室", pinyin: "jiào shì" },
                { chinese: "操场", pinyin: "cāo chǎng" },
                { chinese: "图书馆", pinyin: "tú shū guǎn" },
                { chinese: "讲台", pinyin: "jiǎng tái" },
                { chinese: "奖状", pinyin: "jiǎng zhuàng" }
            ]
        }
    },

    // 动物园主题
    zoo: {
        titles: [
            '《动物世界》',
            '《动物园游记》',
            '《可爱的动物》'
        ],
        vocabulary: {
            core: [
                { chinese: "猴子", pinyin: "hóu zi" },
                { chinese: "大象", pinyin: "dà xiàng" },
                { chinese: "长颈鹿", pinyin: "cháng jǐng lù" },
                { chinese: "老虎", pinyin: "lǎo hǔ" },
                { chinese: "狮子", pinyin: "shī zi" }
            ],
            items: [
                { chinese: "熊猫", pinyin: "xióng māo" },
                { chinese: "大熊猫", pinyin: "dà xióng māo" },
                { chinese: "孔雀", pinyin: "kǒng què" },
                { chinese: "螃蟹", pinyin: "páng xiè" },
                { chinese: "海豹", pinyin: "hǎi bào" },
                { chinese: "笼子", pinyin: "lóng zi" },
                { chinese: "围栏", pinyin: "wéi lán" },
                { chinese: "香蕉", pinyin: "xiāng jiāo" },
                { chinese: "竹子", pinyin: "zhú zi" },
                { chinese: "肉", pinyin: "ròu" }
            ],
            environment: [
                { chinese: "草", pinyin: "cǎo" },
                { chinese: "池", pinyin: "shuǐ chí" },
                { chinese: "石头", pinyin: "shí tou" },
                { chinese: "假山", pinyin: "jiǎ shān" },
                { chinese: "说明牌", pinyin: "shuō míng pái" }
            ]
        }
    },

    // 家庭主题
    home: {
        titles: [
            '《我爱我家》',
            '《幸福一家人》',
            '《温馨的家》'
        ],
        vocabulary: {
            core: [
                { chinese: "爸爸", pinyin: "bà ba" },
                { chinese: "妈妈", pinyin: "mā ma" },
                { chinese: "爷爷", pinyin: "yé ye" },
                { chinese: "奶奶", pinyin: "nǎi nai" },
                { chinese: "孩子", pinyin: "hái zi" }
            ],
            items: [
                { chinese: "沙发", pinyin: "shā fā" },
                { chinese: "电视", pinyin: "diàn shì" },
                { chinese: "餐桌", pinyin: "cān zhuō" },
                { chinese: "椅子", pinyin: "yǐ zi" },
                { chinese: "床", pinyin: "chuáng" },
                { chinese: "衣柜", pinyin: "yī guì" },
                { chinese: "书架", pinyin: "shū jià" },
                { chinese: "冰箱", pinyin: "bīng xiāng" },
                { chinese: "洗衣机", pinyin: "xǐ yī jī" },
                { chinese: "空调", pinyin: "kōng tiáo" }
            ],
            environment: [
                { chinese: "窗户", pinyin: "chuāng hù" },
                { chinese: "门", pinyin: "mén" },
                { chinese: "灯", pinyin: "dēng" },
                { chinese: "地毯", pinyin: "dì tǎn" },
                { chinese: "照片", pinyin: "zhào piàn" }
            ]
        }
    }
};

// 获取主题的词汇数据
function getVocabularyByTheme(theme) {
    return VOCABULARY_DATABASE[theme] || {
        titles: [],
        vocabulary: {
            core: [],
            items: [],
            environment: []
        }
    };
}

// 获取主题的所有词汇
function getAllVocabulary(theme) {
    const vocab = getVocabularyByTheme(theme);
    return [...vocab.vocabulary.core, ...vocab.vocabulary.items, ...vocab.vocabulary.environment];
}

// 格式化词汇为提示词字符串
function formatVocabularyForPrompt(vocab) {
    return vocab.map(item => `${item.pinyin} ${item.chinese}`).join(', ');
}

// 获取主题推荐标题
function getThemeTitles(theme) {
    const data = getVocabularyByTheme(theme);
    return data.titles || [];
}

// 获取特定类别的词汇
function getVocabularyByCategory(theme, category) {
    const data = getVocabularyByTheme(theme);
    return data.vocabulary[category] || [];
}

// 导出数据供其他模块使用
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        VOCABULARY_DATABASE,
        getVocabularyByTheme,
        getAllVocabulary,
        formatVocabularyForPrompt,
        getThemeTitles,
        getVocabularyByCategory
    };
}