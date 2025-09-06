import akshare as ak
import pandas as pd
import requests
import re

# 设置显示格式（方便查看数据）
pd.set_option('display.max_columns', None)  # 显示所有列
pd.set_option('display.width', 1000)        # 调整显示宽度

def get_stock_realtime(stock):
    """获取A股实时行情（腾讯API）"""
    try:
        # 构造腾讯API的URL
        market = "sh" if stock.startswith('6') else "sz"
        url = f"https://qt.gtimg.cn/q={market}{stock}"
        
        # 发送请求
        # 发送请求时添加headers模拟浏览器
        headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
        response = requests.get(url, headers=headers)
        # 强制使用gbk编码，因为腾讯API返回的是gbk编码的中文
        response.encoding = 'gbk'
        data = response.text
        data = response.text
        
        result = {}
        
        # 腾讯股票接口返回格式类似: v_sh600050="1~中国联通~600050~5.70~5.70~5.71~146413~8345~5.70~0.00~0.00%~..."
        # 提取引号内的内容
        match = re.search(r'"(.*?)"', data)
        if not match:
            print("未找到有效数据")
            return result
        
        # 按~分割数据
        stock_info = match.group(1).split('~')
        if len(stock_info) < 46:
            print(f"数据格式不完整，仅包含 {len(stock_info)} 个字段")
            return result
        
        # 提取股票名称 (索引1)
        result['股票名称'] = stock_info[1]
        
        # 提取当日收盘价 (索引3)
        result['当日收盘价'] = stock_info[3]
        
        # 提取涨跌幅 (索引32)
        result['涨跌幅'] = stock_info[32]
        
        # 提取市盈率 (索引39)
        if stock_info[39]:
            result['市盈率'] = stock_info[39]
        
        # 提取总市值 (索引44，单位: 万元)
        if stock_info[44]:
            result['总市值'] = f"{float(stock_info[44])/10000:.2f} 亿"
        
        # 提取流通市值 (索引45，单位: 万元)
        if stock_info[45]:
            result['流通市值'] = f"{float(stock_info[45])/10000:.2f} 亿"
        
        return result
    except Exception as e:
        print(f"获取实时行情失败: {e}")
        return None

def get_stock_history(stock, start_date, end_date):
    """获取A股历史行情（使用腾讯API）"""
    try:
        # 使用腾讯API获取历史数据
        market = "sh" if stock.startswith('6') else "sz"
        url = f"https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?param={market}{stock},day,,,500,qfq"
        
        headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
        
        response = requests.get(url, headers=headers)
        response.encoding = 'utf-8'
        data = response.json()
        
        # 解析腾讯API返回的数据
        if data.get('code') == 0 and 'data' in data:
            stock_data = data['data']
            
            if f"{market}{stock}" in stock_data:
                stock_info = stock_data[f"{market}{stock}"]
                
                # 检查qfqday是否存在
                if "qfqday" in stock_info:
                    kline_data = stock_info["qfqday"]
                    
                    # 创建DataFrame
                    df = pd.DataFrame(kline_data, columns=['date', 'open', 'close', 'high', 'low', 'volume', 'amount'])
                    
                    # 转换数据类型
                    df['date'] = pd.to_datetime(df['date'])
                    df['open'] = pd.to_numeric(df['open'], errors='coerce')
                    df['close'] = pd.to_numeric(df['close'], errors='coerce')
                    df['high'] = pd.to_numeric(df['high'], errors='coerce')
                    df['low'] = pd.to_numeric(df['low'], errors='coerce')
                    df['volume'] = pd.to_numeric(df['volume'], errors='coerce')
                    df['amount'] = pd.to_numeric(df['amount'], errors='coerce')
                    
                    return df
                else:
                    print("qfqday数据不存在")
                    return pd.DataFrame()
            else:
                print(f"股票代码 {market}{stock} 不在返回数据中")
                return pd.DataFrame()
        else:
            print("腾讯API请求失败")
            return pd.DataFrame()
            
    except Exception as e:
        print(f"获取历史行情失败: {e}")
        return None

def get_three_month_high_low(stock):
    """获取近三个月最高价和最低价"""
    try:
        # 计算三个月前的日期
        end_date = pd.Timestamp.now().strftime("%Y%m%d")
        start_date = (pd.Timestamp.now() - pd.DateOffset(months=3)).strftime("%Y%m%d")
        
        # 获取历史数据
        history_data = get_stock_history(stock, start_date, end_date)
        
        if history_data is not None and not history_data.empty:
            # 计算最高价和最低价
            highest_price = history_data['high'].max()
            lowest_price = history_data['low'].min()
            
            return {
                '近三个月最高价': highest_price,
                '近三个月最低价': lowest_price,
                '数据起始日期': start_date,
                '数据结束日期': end_date
            }
        else:
            print("无法获取历史数据来计算最高最低价")
            return None
    except Exception as e:
        print(f"计算近三个月最高最低价失败: {e}")
        return None

if __name__ == "__main__":
    import sys
    
    # 检查是否提供了股票代码参数
    if len(sys.argv) < 2:
        print("使用方法: python eastmoney_stock_scraper.py <股票代码>")
        print("示例: python eastmoney_stock_scraper.py 600519")
        sys.exit(1)
    
    # 从命令行参数获取股票代码
    stock = sys.argv[1]  # 股票代码（不带市场后缀）
    
    # 1. 获取实时行情
    print("----- 实时行情 -----")
    realtime_data = get_stock_realtime(stock)
    if realtime_data is not None and realtime_data:
        # 将字典转换为DataFrame以便按列显示
        df = pd.DataFrame([realtime_data])
        # 重命名列以匹配数据
        df = df.rename(columns={'股票名称': '名称', '当日收盘价': '最新价'})
        # 添加代码列
        df['代码'] = stock
        # 选择需要显示的列
        print(df[['代码', '名称', '最新价', '涨跌幅', '市盈率', '总市值']])
    
    # 2. 获取历史数据（不显示，仅用于计算近三个月最高最低价）
    # 注意：此数据在后台获取，但不显示在输出中
    
    # 3. 获取近三个月最高价和最低价
    print("\n----- 近三个月价格区间 -----")
    high_low_data = get_three_month_high_low(stock)
    if high_low_data is not None:
        print(f"数据期间: {high_low_data['数据起始日期']} 至 {high_low_data['数据结束日期']}")
        print(f"近三个月最高价: {high_low_data['近三个月最高价']:.2f}")
        print(f"近三个月最低价: {high_low_data['近三个月最低价']:.2f}")
    