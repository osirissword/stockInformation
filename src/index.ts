import { basekit, FieldType, field, FieldComponent, FieldCode, NumberFormatter, AuthorizationType } from '@lark-opdev/block-basekit-server-api';
const { t } = field;

// 通过addDomainList添加请求接口的域名
basekit.addDomainList(['api.example.com']); // 替换为实际的股票API域名

basekit.addField({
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
      component: FieldComponent.FieldSelect,
      props: {
        supportType: [FieldType.Text],
      },
      validator: {
        required: true,
      }
    },
  ],
  // 定义捷径的返回结果类型
  resultType: {
    type: FieldType.Object,
    extra: {
      icon: {
        light: 'https://lf3-static.bytednsdoc.com/obj/eden-cn/eqgeh7upeubqnulog/chatbot.svg',
      },
      properties: [
        {
          key: 'idV3', // 修改key
          isGroupByKey: true,
          type: FieldType.Text,
          title: 'id',
          hidden: true,
        },
        {
          key: 'stockCodeV3', // 修改key
          type: FieldType.Text,
          title: t('stockCode'),
          hidden: true, // 隐藏股票代码字段，不在显示结果中出现
        },
        {
          key: 'peRatioV3', // 修改key
          type: FieldType.Number,
          title: t('peRatio'),
          extra: {
            formatter: NumberFormatter.DIGITAL_ROUNDED_2,
          }
        },
        {
          key: 'priceV3', // 修改key
          type: FieldType.Number,
          title: t('price'),
          primary: true, // 将价格字段设置为主键
          extra: {
            formatter: NumberFormatter.DIGITAL_ROUNDED_2,
          }
        },
        {
          key: 'dayHighV3', // 修改key
          type: FieldType.Number,
          title: t('dayHigh'),
          extra: {
            formatter: NumberFormatter.DIGITAL_ROUNDED_2,
          }
        },
        {
          key: 'dayLowV3', // 修改key
          type: FieldType.Number,
          title: t('dayLow'),
          extra: {
            formatter: NumberFormatter.DIGITAL_ROUNDED_2,
          }
        },
        {
          key: 'threeMonthHighV3', // 修改key
          type: FieldType.Number,
          title: t('threeMonthHigh'),
          extra: {
            formatter: NumberFormatter.DIGITAL_ROUNDED_2,
          }
        },
        {
          key: 'threeMonthLowV3', // 修改key
          type: FieldType.Number,
          title: t('threeMonthLow'),
          extra: {
            formatter: NumberFormatter.DIGITAL_ROUNDED_2,
          }
        },
        {
          key: 'volumeV3', // 修改key
          type: FieldType.Number,
          title: t('volume'),
          extra: {
            formatter: NumberFormatter.DIGITAL_ROUNDED_1,
          }
        },
        {
          key: 'marketCapV3', // 修改key
          type: FieldType.Number,
          title: t('marketCap'),
          extra: {
            formatter: NumberFormatter.DIGITAL_ROUNDED_1,
          }
        },
        {
          key: 'floatMarketCapV3', // 修改key
          type: FieldType.Number,
          title: t('floatMarketCap'),
          extra: {
            formatter: NumberFormatter.DIGITAL_ROUNDED_1,
          }
        },
        {
          key: 'changePercentV3', // 修改key
          type: FieldType.Number,
          title: t('changePercent'),
          extra: {
            formatter: NumberFormatter.DIGITAL_ROUNDED_2,
          }
        },
      ],
    },
  },
  // formItemParams 为运行时传入的字段参数，对应字段配置里的 formItems （如引用的依赖字段）
  execute: async (formItemParams: { stockCodeV3: any }, context) => { // 修改参数名
    // 处理stockCode参数，可能是文本对象或字符串
    let stockCodeValue = '';
    if (formItemParams.stockCodeV3) { // 修改参数引用
      if (typeof formItemParams.stockCodeV3 === 'string') { // 修改参数引用
        stockCodeValue = formItemParams.stockCodeV3; // 修改参数引用
      } else if (Array.isArray(formItemParams.stockCodeV3) && formItemParams.stockCodeV3.length > 0) { // 修改参数引用
        // 处理文本对象数组的情况
        const stockCodeObj = formItemParams.stockCodeV3[0]; // 修改参数引用
        if (stockCodeObj && stockCodeObj.text) {
          stockCodeValue = stockCodeObj.text;
        }
      } else if (formItemParams.stockCodeV3.text) { // 修改参数引用
        // 处理单个文本对象的情况
        stockCodeValue = formItemParams.stockCodeV3.text; // 修改参数引用
      }
    }
    
    /** 为方便查看日志，使用此方法替代console.log */
    function debugLog(arg: any) {
      // @ts-ignore
      console.log(JSON.stringify({
        formItemParams,
        context,
        arg
      }))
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
        code: FieldCode.Success,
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
      }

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
    } catch (e) {
      console.log('====error', String(e));
      debugLog({
        '===999 异常错误': String(e)
      });
      /** 返回非 Success 的错误码，将会在单元格上显示报错，请勿返回msg、message之类的字段，它们并不会起作用。
       * 对于未知错误，请直接返回 FieldCode.Error，然后通过查日志来排查错误原因。
       */
      return {
        code: FieldCode.Error,
      }
    }
  },
});
export default basekit;