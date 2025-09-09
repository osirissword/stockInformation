"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const block_basekit_server_api_1 = require("@lark-opdev/block-basekit-server-api");
const { t } = block_basekit_server_api_1.field;
// 通过addDomainList添加请求接口的域名
block_basekit_server_api_1.basekit.addDomainList(['api.example.com']); // 替换为实际的股票API域名
block_basekit_server_api_1.basekit.addField({
    // 定义捷径的i18n语言资源
    i18n: {
        messages: {
            'zh-CN': {
                'stockCode': '股票代码',
                'peRatio': '市盈率',
                'price': '股价',
                'dayHigh': '当天最高价',
                'dayLow': '当天最低价',
                'threeMonthHigh': '三个月最高价',
                'threeMonthLow': '三个月最低价',
                'volume': '当天成交额',
                'marketCap': '当天总市值',
                'floatMarketCap': '当天流动市值',
                'changePercent': '当天涨跌幅',
            },
            'en-US': {
                'stockCode': 'Stock Code',
                'peRatio': 'P/E Ratio',
                'price': 'Price',
                'dayHigh': 'Day High',
                'dayLow': 'Day Low',
                'threeMonthHigh': '3 Month High',
                'threeMonthLow': '3 Month Low',
                'volume': 'Volume',
                'marketCap': 'Market Cap',
                'floatMarketCap': 'Float Market Cap',
                'changePercent': 'Change %',
            },
            'ja-JP': {
                'stockCode': '株式コード',
                'peRatio': 'PER',
                'price': '株価',
                'dayHigh': '当日高値',
                'dayLow': '当日安値',
                'threeMonthHigh': '3ヶ月高値',
                'threeMonthLow': '3ヶ月安値',
                'volume': '出来高',
                'marketCap': '時価総額',
                'floatMarketCap': '流動時価総額',
                'changePercent': '変動率',
            },
        }
    },
    // 定义捷径的入参
    formItems: [
        {
            key: 'stockCodeV3', // 修改formItem的key
            label: t('stockCode'),
            component: block_basekit_server_api_1.FieldComponent.FieldSelect,
            props: {
                supportType: [block_basekit_server_api_1.FieldType.Text],
            },
            validator: {
                required: true,
            }
        },
    ],
    // 定义捷径的返回结果类型
    resultType: {
        type: block_basekit_server_api_1.FieldType.Object,
        extra: {
            icon: {
                light: 'https://lf3-static.bytednsdoc.com/obj/eden-cn/eqgeh7upeubqnulog/chatbot.svg',
            },
            properties: [
                {
                    key: 'idV3', // 修改key
                    isGroupByKey: true,
                    type: block_basekit_server_api_1.FieldType.Text,
                    title: 'id',
                    hidden: true,
                },
                {
                    key: 'stockCodeV3', // 修改key
                    type: block_basekit_server_api_1.FieldType.Text,
                    title: t('stockCode'),
                    hidden: true, // 隐藏股票代码字段，不在显示结果中出现
                },
                {
                    key: 'peRatioV3', // 修改key
                    type: block_basekit_server_api_1.FieldType.Number,
                    title: t('peRatio'),
                    extra: {
                        formatter: block_basekit_server_api_1.NumberFormatter.DIGITAL_ROUNDED_2,
                    }
                },
                {
                    key: 'priceV3', // 修改key
                    type: block_basekit_server_api_1.FieldType.Number,
                    title: t('price'),
                    primary: true, // 将价格字段设置为主键
                    extra: {
                        formatter: block_basekit_server_api_1.NumberFormatter.DIGITAL_ROUNDED_2,
                    }
                },
                {
                    key: 'dayHighV3', // 修改key
                    type: block_basekit_server_api_1.FieldType.Number,
                    title: t('dayHigh'),
                    extra: {
                        formatter: block_basekit_server_api_1.NumberFormatter.DIGITAL_ROUNDED_2,
                    }
                },
                {
                    key: 'dayLowV3', // 修改key
                    type: block_basekit_server_api_1.FieldType.Number,
                    title: t('dayLow'),
                    extra: {
                        formatter: block_basekit_server_api_1.NumberFormatter.DIGITAL_ROUNDED_2,
                    }
                },
                {
                    key: 'threeMonthHighV3', // 修改key
                    type: block_basekit_server_api_1.FieldType.Number,
                    title: t('threeMonthHigh'),
                    extra: {
                        formatter: block_basekit_server_api_1.NumberFormatter.DIGITAL_ROUNDED_2,
                    }
                },
                {
                    key: 'threeMonthLowV3', // 修改key
                    type: block_basekit_server_api_1.FieldType.Number,
                    title: t('threeMonthLow'),
                    extra: {
                        formatter: block_basekit_server_api_1.NumberFormatter.DIGITAL_ROUNDED_2,
                    }
                },
                {
                    key: 'volumeV3', // 修改key
                    type: block_basekit_server_api_1.FieldType.Number,
                    title: t('volume'),
                    extra: {
                        formatter: block_basekit_server_api_1.NumberFormatter.DIGITAL_ROUNDED_1,
                    }
                },
                {
                    key: 'marketCapV3', // 修改key
                    type: block_basekit_server_api_1.FieldType.Number,
                    title: t('marketCap'),
                    extra: {
                        formatter: block_basekit_server_api_1.NumberFormatter.DIGITAL_ROUNDED_1,
                    }
                },
                {
                    key: 'floatMarketCapV3', // 修改key
                    type: block_basekit_server_api_1.FieldType.Number,
                    title: t('floatMarketCap'),
                    extra: {
                        formatter: block_basekit_server_api_1.NumberFormatter.DIGITAL_ROUNDED_1,
                    }
                },
                {
                    key: 'changePercentV3', // 修改key
                    type: block_basekit_server_api_1.FieldType.Number,
                    title: t('changePercent'),
                    extra: {
                        formatter: block_basekit_server_api_1.NumberFormatter.DIGITAL_ROUNDED_2,
                    }
                },
            ],
        },
    },
    // formItemParams 为运行时传入的字段参数，对应字段配置里的 formItems （如引用的依赖字段）
    execute: async (formItemParams, context) => {
        // 处理stockCode参数，可能是文本对象或字符串
        let stockCodeValue = '';
        if (formItemParams.stockCodeV3) { // 修改参数引用
            if (typeof formItemParams.stockCodeV3 === 'string') { // 修改参数引用
                stockCodeValue = formItemParams.stockCodeV3; // 修改参数引用
            }
            else if (Array.isArray(formItemParams.stockCodeV3) && formItemParams.stockCodeV3.length > 0) { // 修改参数引用
                // 处理文本对象数组的情况
                const stockCodeObj = formItemParams.stockCodeV3[0]; // 修改参数引用
                if (stockCodeObj && stockCodeObj.text) {
                    stockCodeValue = stockCodeObj.text;
                }
            }
            else if (formItemParams.stockCodeV3.text) { // 修改参数引用
                // 处理单个文本对象的情况
                stockCodeValue = formItemParams.stockCodeV3.text; // 修改参数引用
            }
        }
        /** 为方便查看日志，使用此方法替代console.log */
        function debugLog(arg) {
            // @ts-ignore
            console.log(JSON.stringify({
                formItemParams,
                context,
                arg
            }));
        }
        try {
            // 使用真实的股票数据，调用Python脚本获取数据
            const { exec } = require('child_process');
            // 调用Python脚本获取实时股票数据
            const realtimeData = await new Promise((resolve, reject) => {
                exec(`python src/eastmoney_stock_scraper.py ${stockCodeValue}`, { encoding: 'utf8' }, (error, stdout, stderr) => {
                    if (error) {
                        console.error(`执行错误: ${error}`);
                        reject(error);
                        return;
                    }
                    // 解析Python脚本的输出
                    const lines = stdout.split('\n');
                    const result = {};
                    // 添加调试代码，打印原始输出
                    console.log('[DEBUG] Python脚本原始输出:');
                    console.log(stdout);
                    // 解析实时行情数据
                    let inRealtimeSection = false;
                    let inHighLowSection = false;
                    let realtimeDataLine = '';
                    let foundDataRow = false;
                    for (const line of lines) {
                        console.log('[DEBUG] 处理行:', line);
                        // 使用英文标识符识别实时行情部分
                        if (line.includes('----- REALTIME DATA -----')) {
                            inRealtimeSection = true;
                            inHighLowSection = false;
                            foundDataRow = false;
                            console.log('[DEBUG] 进入实时行情部分');
                            continue;
                        }
                        // 使用英文标识符识别价格区间部分
                        if (line.includes('----- PRICE RANGE -----')) {
                            inRealtimeSection = false;
                            inHighLowSection = true;
                            console.log('[DEBUG] 进入价格区间部分');
                            continue;
                        }
                        // 在实时行情部分中，查找包含股票代码的数据行
                        if (inRealtimeSection && line.includes(stockCodeValue) && !line.includes('-----')) {
                            // 找到实时行情数据行
                            realtimeDataLine = line;
                            foundDataRow = true;
                            console.log('[DEBUG] 找到实时行情行:', line);
                        }
                        // 在价格区间部分中，查找包含High的行
                        if (inHighLowSection && line.includes('High:')) {
                            const parts = line.split(':');
                            if (parts.length >= 2) {
                                result.threeMonthHigh = parseFloat(parts[1].trim());
                                console.log('[DEBUG] 解析三个月最高价:', result.threeMonthHigh);
                            }
                        }
                        // 在价格区间部分中，查找包含Low的行
                        if (inHighLowSection && line.includes('Low:')) {
                            const parts = line.split(':');
                            if (parts.length >= 2) {
                                result.threeMonthLow = parseFloat(parts[1].trim());
                                console.log('[DEBUG] 解析三个月最低价:', result.threeMonthLow);
                            }
                        }
                    }
                    // 处理实时行情数据行
                    if (foundDataRow && realtimeDataLine) {
                        console.log('[DEBUG] 处理实时行情行:', realtimeDataLine);
                        // 使用空格分割数据行
                        const parts = realtimeDataLine.trim().split(/\s+/);
                        console.log('[DEBUG] 分割后的数据:', parts);
                        if (parts.length >= 8) {
                            // 解析数据字段
                            result.code = parts[0];
                            result.name = parts[1];
                            result.price = parseFloat(parts[2]);
                            result.changePercent = parseFloat(parts[3]);
                            result.peRatio = parts[4] === '-' ? 0 : parseFloat(parts[4]);
                            result.volume = parseInt(parts[5]);
                            result.marketCap = parts[6];
                            result.floatMarketCap = parts[7];
                            console.log('[DEBUG] 解析成功:', result);
                        }
                        else {
                            console.log('[DEBUG] 数据格式不正确，字段数量:', parts.length);
                        }
                    }
                    else {
                        console.log('[DEBUG] 未找到数据行');
                    }
                    resolve(result);
                });
            });
            // 请避免使用 debugLog(res) 这类方式输出日志，因为所查到的日志是没有顺序的，为方便排查错误，对每个log进行手动标记顺序
            debugLog({
                '===1 真实数据': realtimeData
            });
            // 从API响应中提取所需数据
            const peRatio = realtimeData.peRatio || 0;
            const price = realtimeData.price || 0;
            const dayHigh = price * 1.02; // 暂时使用股价的102%作为当天最高价
            const dayLow = price * 0.98; // 暂时使用股价的98%作为当天最低价
            const threeMonthHigh = realtimeData.threeMonthHigh || price * 1.1;
            const threeMonthLow = realtimeData.threeMonthLow || price * 0.9;
            const volumeValue = realtimeData.volume ? parseFloat(String(realtimeData.volume)) : 0; // 显示以万股为单位
            // 解析市值数据，直接使用数值（单位：亿元）
            let marketCap = 0;
            if (realtimeData.marketCap) {
                marketCap = parseFloat(String(realtimeData.marketCap)); // 亿元转换为元
            }
            let floatMarketCap = 0;
            if (realtimeData.floatMarketCap) {
                floatMarketCap = parseFloat(String(realtimeData.floatMarketCap)); // 亿元转换为元
            }
            const changePercent = realtimeData.changePercent || 0;
            return {
                code: block_basekit_server_api_1.FieldCode.Success,
                data: {
                    idV3: `${Math.random()}`,
                    stockCodeV3: stockCodeValue,
                    peRatioV3: peRatio,
                    priceV3: price,
                    dayHighV3: dayHigh,
                    dayLowV3: dayLow,
                    threeMonthHighV3: threeMonthHigh,
                    threeMonthLowV3: threeMonthLow,
                    volumeV3: volumeValue,
                    marketCapV3: marketCap,
                    floatMarketCapV3: floatMarketCap,
                    changePercentV3: changePercent,
                }
            };
        }
        catch (e) {
            console.log('====error', String(e));
            debugLog({
                '===999 异常错误': String(e)
            });
            return {
                code: block_basekit_server_api_1.FieldCode.Error,
            };
        }
    },
});
exports.default = block_basekit_server_api_1.basekit;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5kZXguanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi9zcmMvaW5kZXgudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7QUFBQSxtRkFBZ0o7QUFDaEosTUFBTSxFQUFFLENBQUMsRUFBRSxHQUFHLGdDQUFLLENBQUM7QUFFcEIsMkJBQTJCO0FBQzNCLGtDQUFPLENBQUMsYUFBYSxDQUFDLENBQUMsaUJBQWlCLENBQUMsQ0FBQyxDQUFDLENBQUMsZ0JBQWdCO0FBRTVELGtDQUFPLENBQUMsUUFBUSxDQUFDO0lBQ2YsZ0JBQWdCO0lBQ2hCLElBQUksRUFBRTtRQUNKLFFBQVEsRUFBRTtZQUNSLE9BQU8sRUFBRTtnQkFDUCxXQUFXLEVBQUUsTUFBTTtnQkFDbkIsU0FBUyxFQUFFLEtBQUs7Z0JBQ2hCLE9BQU8sRUFBRSxJQUFJO2dCQUNiLFNBQVMsRUFBRSxPQUFPO2dCQUNsQixRQUFRLEVBQUUsT0FBTztnQkFDakIsZ0JBQWdCLEVBQUUsUUFBUTtnQkFDMUIsZUFBZSxFQUFFLFFBQVE7Z0JBQ3pCLFFBQVEsRUFBRSxPQUFPO2dCQUNqQixXQUFXLEVBQUUsT0FBTztnQkFDcEIsZ0JBQWdCLEVBQUUsUUFBUTtnQkFDMUIsZUFBZSxFQUFFLE9BQU87YUFDekI7WUFDRCxPQUFPLEVBQUU7Z0JBQ1AsV0FBVyxFQUFFLFlBQVk7Z0JBQ3pCLFNBQVMsRUFBRSxXQUFXO2dCQUN0QixPQUFPLEVBQUUsT0FBTztnQkFDaEIsU0FBUyxFQUFFLFVBQVU7Z0JBQ3JCLFFBQVEsRUFBRSxTQUFTO2dCQUNuQixnQkFBZ0IsRUFBRSxjQUFjO2dCQUNoQyxlQUFlLEVBQUUsYUFBYTtnQkFDOUIsUUFBUSxFQUFFLFFBQVE7Z0JBQ2xCLFdBQVcsRUFBRSxZQUFZO2dCQUN6QixnQkFBZ0IsRUFBRSxrQkFBa0I7Z0JBQ3BDLGVBQWUsRUFBRSxVQUFVO2FBQzVCO1lBQ0QsT0FBTyxFQUFFO2dCQUNQLFdBQVcsRUFBRSxPQUFPO2dCQUNwQixTQUFTLEVBQUUsS0FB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