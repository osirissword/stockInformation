import akshare as ak
import pandas as pd
import requests
import re
import ssl

# 设置显示格式（方便查看数据）
pd.set_option('display.max_columns', None)  # 显示所有列
pd.set_option('display.width', 1000)        # 调整显示宽度

def get_stock_realtime(stock):
    """获取A股实时行情（使用腾讯API）"""
    try:
        # 使用腾讯API获取实时数据
        market = "sh" if stock.startswith('6') else "sz"
        url = f"https://qt.gtimg.cn/q={market}{stock}"
        
        headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
        # 添加SSL配置
        session = requests.Session()
        session.verify = False  # 禁用SSL验证
        session.mount('https://', requests.adapters.HTTPAdapter(max_retries=3))
        
        response = session.get(url, headers=headers, timeout=10)
        # 强制使用gbk编码，因为腾讯API返回的是gbk编码的中文
        response.encoding = 'gbk'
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
        
        if len(stock_info) < 76:
            print(f"数据格式不完整，仅包含 {len(stock_info)} 个字段")
            return result
        
        # 提取股票名称 (索引1)
        result['name'] = stock_info[1]
        
        # 提取当日收盘价 (索引3)
        result['price'] = float(stock_info[3])
        
        # 提取涨跌幅 (索引32)
        result['change_percent'] = float(stock_info[32])
        
        # 提取市盈率 (索引39)
        if stock_info[39] and stock_info[39] != '':
            result['pe_ratio'] = float(stock_info[39])
        else:
            result['pe_ratio'] = 0
        
        # 提取成交量 (索引6，单位可能是手)
        try:
            if stock_info[6] and stock_info[6] != '':
                # 索引6的值可能是成交量，单位是手
                volume = float(stock_info[6])
                # 将成交量从手转换为万股（1手=100股，1万股=10000股）
                result['volume'] = volume / 100  # 转换为万股
            else:
                result['volume'] = 0
        except ValueError as e:
            print(f"成交量转换错误: {e}")
            result['volume'] = 0

        # 提取流通市值 (索引44)
        try:
            if stock_info[44] and stock_info[44] != '':
                result['float_market_cap'] = float(stock_info[44])
            else:
                result['float_market_cap'] = 0.00
        except ValueError:
            result['float_market_cap'] = 0.00
        
        # 提取总市值 (索引45)
        try:
            if stock_info[45] and stock_info[45] != '':
                result['market_cap'] = float(stock_info[45])
            else:
                result['market_cap'] = 0.00
        except ValueError:
            result['market_cap'] = 0.00
        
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
        
        # 添加SSL配置
        session = requests.Session()
        session.verify = False  # 禁用SSL验证
        session.mount('https://', requests.adapters.HTTPAdapter(max_retries=3))
        
        response = session.get(url, headers=headers, timeout=10)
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
                'high': highest_price,
                'low': lowest_price,
                'start_date': start_date,
                'end_date': end_date
            }
        else:
            print("无法获取历史数据来计算最高最低价")
            return None
    except Exception as e:
        print(f"计算近三个月最高最低价失败: {e}")
        return None

if __name__ == "__main__":
    import sys
    
    # 禁用SSL警告
    import urllib3
    urllib3.disable_warnings(urllib3.exceptions.InsecureRequestWarning)
    
    # 检查是否提供了股票代码参数
    if len(sys.argv) < 2:
        print("使用方法: python eastmoney_stock_scraper.py <股票代码>")
        print("示例: python eastmoney_stock_scraper.py 600519")
        sys.exit(1)
    
    # 从命令行参数获取股票代码
    stock = sys.argv[1]  # 股票代码（不带市场后缀）
    
    # 1. 获取实时行情
    print("----- REALTIME DATA -----")
    realtime_data = get_stock_realtime(stock)
    if realtime_data is not None and realtime_data:
        # 创建DataFrame并格式化输出
        df = pd.DataFrame([realtime_data])
        # 添加代码列
        df['code'] = stock
        # 选择需要显示的列
        print(df[['code', 'name', 'price', 'change_percent', 'pe_ratio', 'volume', 'market_cap', 'float_market_cap']].to_string(index=False))
    
    # 2. 获取近三个月最高价和最低价
    print("\n----- PRICE RANGE -----")
    high_low_data = get_three_month_high_low(stock)
    if high_low_data is not None:
        print(f"Start Date: {high_low_data['start_date']}")
        print(f"End Date: {high_low_data['end_date']}")
        print(f"High: {high_low_data['high']:.2f}")
        print(f"Low: {high_low_data['low']:.2f}")
    