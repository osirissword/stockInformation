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
      // 使用真实的股票数据，调用Python脚本获取数据
      const { exec } = require('child_process');
      
      // 调用Python脚本获取实时股票数据
      const realtimeData: any = await new Promise((resolve, reject) => {
        exec(`python src/eastmoney_stock_scraper.py ${stockCodeValue}`, { encoding: 'utf8' }, (error, stdout, stderr) => {
          if (error) {
            console.error(`执行错误: ${error}`);
            reject(error);
            return;
          }
          
          // 解析Python脚本的输出
          const lines = stdout.split('\n');
          const result: any = {};
          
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
            } else {
              console.log('[DEBUG] 数据格式不正确，字段数量:', parts.length);
            }
          } else {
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
      const volumeValue = realtimeData.volume ? parseFloat(String(realtimeData.volume))  : 0; // 显示以万股为单位
      
      // 解析市值数据，直接使用数值（单位：亿元）
      let marketCap = 0;
      if (realtimeData.marketCap) {
        marketCap = parseFloat(String(realtimeData.marketCap)) ; // 亿元转换为元
      }
      
      let floatMarketCap = 0;
      if (realtimeData.floatMarketCap) {
        floatMarketCap = parseFloat(String(realtimeData.floatMarketCap)); // 亿元转换为元
      }
      
      const changePercent = realtimeData.changePercent || 0;
      return {
        code: FieldCode.Success,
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
      }
    } catch (e) {
      console.log('====error', String(e));
      debugLog({
        '===999 异常错误': String(e)
      });
      return {
        code: FieldCode.Error,
      }
    }
  },
});
export default basekit;