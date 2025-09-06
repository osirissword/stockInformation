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
            // 使用模拟数据进行测试，实际部署时需要替换为真实的股票API
            // const res: any = await context.fetch(`https://api.example.com/stock/${stockCodeValue}`, { // 替换为实际的股票API
            //   method: 'GET',
            // }).then(res => res.json());
            // 模拟股票数据
            const mockData = {
                peRatio: (Math.random() * 50 + 10).toFixed(2),
                price: (Math.random() * 100 + 10).toFixed(2),
                dayHigh: (Math.random() * 110 + 15).toFixed(2),
                dayLow: (Math.random() * 90 + 5).toFixed(2),
                threeMonthHigh: (Math.random() * 150 + 20).toFixed(2),
                threeMonthLow: (Math.random() * 50 + 5).toFixed(2),
                volume: Math.floor(Math.random() * 1000000 + 100000),
                marketCap: Math.floor(Math.random() * 100000000 + 10000000),
                floatMarketCap: Math.floor(Math.random() * 80000000 + 8000000),
                changePercent: (Math.random() * 10 - 5).toFixed(2),
            };
            // 请避免使用 debugLog(res) 这类方式输出日志，因为所查到的日志是没有顺序的，为方便排查错误，对每个log进行手动标记顺序
            debugLog({
                '===1 模拟数据': mockData
            });
            // 从API响应中提取所需数据
            const peRatio = parseFloat(mockData.peRatio) || 0;
            const price = parseFloat(mockData.price) || 0;
            const dayHigh = parseFloat(mockData.dayHigh) || 0;
            const dayLow = parseFloat(mockData.dayLow) || 0;
            const threeMonthHigh = parseFloat(mockData.threeMonthHigh) || 0;
            const threeMonthLow = parseFloat(mockData.threeMonthLow) || 0;
            const volume = mockData.volume || 0;
            const marketCap = mockData.marketCap || 0;
            const floatMarketCap = mockData.floatMarketCap || 0;
            const changePercent = parseFloat(mockData.changePercent) || 0;
            return {
                code: block_basekit_server_api_1.FieldCode.Success,
                data: {
                    idV3: `${Math.random()}`, // 修改key
                    stockCodeV3: stockCodeValue, // 修改key
                    peRatioV3: peRatio, // 修改key
                    priceV3: price, // 修改key
                    dayHighV3: dayHigh, // 修改key
                    dayLowV3: dayLow, // 修改key
                    threeMonthHighV3: threeMonthHigh, // 修改key
                    threeMonthLowV3: threeMonthLow, // 修改key
                    volumeV3: volume, // 修改key
                    marketCapV3: marketCap, // 修改key
                    floatMarketCapV3: floatMarketCap, // 修改key
                    changePercentV3: changePercent, // 修改key
                }
            };
            /*
              如果错误原因明确，想要向使用者传递信息，要避免直接报错，可将错误信息当作成功结果返回：
      
            return {
              code: FieldCode.Success,
              data: {
                idV3: `具体错误原因`, // 修改key
                stockCodeV3: stockCodeValue, // 修改key
                peRatioV3: 0, // 修改key
                priceV3: 0, // 修改key
                dayHighV3: 0, // 修改key
                dayLowV3: 0, // 修改key
                threeMonthHighV3: 0, // 修改key
                threeMonthLowV3: 0, // 修改key
                volumeV3: 0, // 修改key
                marketCapV3: 0, // 修改key
                floatMarketCapV3: 0, // 修改key
                changePercentV3: 0, // 修改key
              }
            }
      
            */
        }
        catch (e) {
            console.log('====error', String(e));
            debugLog({
                '===999 异常错误': String(e)
            });
            /** 返回非 Success 的错误码，将会在单元格上显示报错，请勿返回msg、message之类的字段，它们并不会起作用。
             * 对于未知错误，请直接返回 FieldCode.Error，然后通过查日志来排查错误原因。
             */
            return {
                code: block_basekit_server_api_1.FieldCode.Error,
            };
        }
    },
});
exports.default = block_basekit_server_api_1.basekit;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5kZXguanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi9zcmMvaW5kZXgudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7QUFBQSxtRkFBZ0o7QUFDaEosTUFBTSxFQUFFLENBQUMsRUFBRSxHQUFHLGdDQUFLLENBQUM7QUFFcEIsMkJBQTJCO0FBQzNCLGtDQUFPLENBQUMsYUFBYSxDQUFDLENBQUMsaUJBQWlCLENBQUMsQ0FBQyxDQUFDLENBQUMsZ0JBQWdCO0FBRTVELGtDQUFPLENBQUMsUUFBUSxDQUFDO0lBQ2YsZ0JBQWdCO0lBQ2hCLElBQUksRUFBRTtRQUNKLFFBQVEsRUFBRTtZQUNSLE9BQU8sRUFBRTtnQkFDUCxXQUFXLEVBQUUsTUFBTTtnQkFDbkIsU0FBUyxFQUFFLEtBQUs7Z0JBQ2hCLE9BQU8sRUFBRSxJQUFJO2dCQUNiLFNBQVMsRUFBRSxPQUFPO2dCQUNsQixRQUFRLEVBQUUsT0FBTztnQkFDakIsZ0JBQWdCLEVBQUUsUUFBUTtnQkFDMUIsZUFBZSxFQUFFLFFBQVE7Z0JBQ3pCLFFBQVEsRUFBRSxPQUFPO2dCQUNqQixXQUFXLEVBQUUsT0FBTztnQkFDcEIsZ0JBQWdCLEVBQUUsUUFBUTtnQkFDMUIsZUFBZSxFQUFFLE9BQU87YUFDekI7WUFDRCxPQUFPLEVBQUU7Z0JBQ1AsV0FBVyxFQUFFLFlBQVk7Z0JBQ3pCLFNBQVMsRUFBRSxXQUFXO2dCQUN0QixPQUFPLEVBQUUsT0FBTztnQkFDaEIsU0FBUyxFQUFFLFVBQVU7Z0JBQ3JCLFFBQVEsRUFBRSxTQUFTO2dCQUNuQixnQkFBZ0IsRUFBRSxjQUFjO2dCQUNoQyxlQUFlLEVBQUUsYUFBYTtnQkFDOUIsUUFBUSxFQUFFLFFBQVE7Z0JBQ2xCLFdBQVcsRUFBRSxZQUFZO2dCQUN6QixnQkFBZ0IsRUFBRSxrQkFBa0I7Z0JBQ3BDLGVBQWUsRUFBRSxVQUFVO2FBQzVCO1lBQ0QsT0FBTyxFQUFFO2dCQUNQLFdBQVcsRUFBRSxPQUFPO2dCQUNwQixTQUFTLEVBQUUsS0FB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