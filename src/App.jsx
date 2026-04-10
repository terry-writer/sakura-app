import { useState, useEffect, useRef } from 'react';

const LOCATION_DATA = {
  miyagi: {
    name: '宮城県',
    areas: [
      { id: 'taihaku', name: '仙台市 太白区', lat: 38.225, lon: 140.877 },
      { id: 'aoba', name: '仙台市 青葉区', lat: 38.268, lon: 140.872 },
      { id: 'miyagino', name: '仙台市 宮城野区', lat: 38.258, lon: 140.892 },
      { id: 'wakabayashi', name: '仙台市 若林区', lat: 38.243, lon: 140.901 },
      { id: 'izumi', name: '仙台市 泉区', lat: 38.316, lon: 140.880 },
      { id: 'natori', name: '名取市', lat: 38.171, lon: 140.891 },
      { id: 'iwanuma', name: '岩沼市', lat: 38.104, lon: 140.870 },
      { id: 'tagajo', name: '多賀城市', lat: 38.293, lon: 141.004 },
      { id: 'shiogama', name: '塩竈市', lat: 38.314, lon: 141.022 },
      { id: 'tomiya', name: '富谷市', lat: 38.360, lon: 140.885 },
      { id: 'ishinomaki', name: '石巻市', lat: 38.434, lon: 141.302 },
      { id: 'osaki', name: '大崎市', lat: 38.574, lon: 140.954 },
      { id: 'kurihara', name: '栗原市', lat: 38.730, lon: 141.020 },
      { id: 'tome', name: '登米市', lat: 38.605, lon: 141.189 },
      { id: 'kesennuma', name: '気仙沼市', lat: 38.908, lon: 141.569 },
      { id: 'shiroishi', name: '白石市', lat: 38.002, lon: 140.620 },
      { id: 'kakuda', name: '角田市', lat: 37.977, lon: 140.782 },
      { id: 'higashimatsushima', name: '東松島市', lat: 38.426, lon: 141.211 },
    ],
  },
};

// 花びらコンポーネント
function Petal({ style }) {
  return (
    <div style={{
      position: 'fixed',
      top: '-40px',
      fontSize: '18px',
      opacity: 0,
      animation: 'fall linear infinite',
      userSelect: 'none',
      pointerEvents: 'none',
      zIndex: 0,
      ...style,
    }}>
      🌸
    </div>
  );
}

const PETALS = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  animationDuration: `${6 + Math.random() * 8}s`,
  animationDelay: `${Math.random() * 10}s`,
  fontSize: `${12 + Math.random() * 14}px`,
  opacity: 0.4 + Math.random() * 0.4,
}));

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@400;600;800&family=Noto+Sans+JP:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: #fdf8f5;
    min-height: 100vh;
    font-family: 'Noto Sans JP', sans-serif;
  }

  @keyframes fall {
    0%   { transform: translateY(0px) translateX(0px) rotate(0deg); opacity: 0; }
    10%  { opacity: 0.7; }
    90%  { opacity: 0.4; }
    100% { transform: translateY(110vh) translateX(60px) rotate(360deg); opacity: 0; }
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  @keyframes pulse-soft {
    0%, 100% { box-shadow: 0 0 0 0 rgba(210, 130, 150, 0.3); }
    50%       { box-shadow: 0 0 0 10px rgba(210, 130, 150, 0); }
  }

  @keyframes pulse-opacity {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }

  @keyframes shimmer {
    0%   { background-position: -200% center; }
    100% { background-position: 200% center; }
  }

  .app-wrap {
    position: relative;
    min-height: 100vh;
    overflow: hidden;
  }

  .app {
    position: relative;
    z-index: 1;
    max-width: 520px;
    margin: 0 auto;
    padding: 48px 24px 80px;
    animation: fadeUp 0.8s ease both;
  }

  /* ─── HEADER ─── */
  .header {
    text-align: center;
    margin-bottom: 52px;
  }
  .header-kana {
    font-size: 11px;
    letter-spacing: 4px;
    color: #c9a0a8;
    margin-bottom: 10px;
    font-family: 'Noto Sans JP', sans-serif;
    font-weight: 300;
  }
  .header-title {
    font-family: 'Shippori Mincho', serif;
    font-size: 42px;
    font-weight: 800;
    color: #3a2030;
    letter-spacing: 8px;
    line-height: 1.1;
  }
  .header-divider {
    width: 40px;
    height: 2px;
    background: linear-gradient(90deg, transparent, #d4899a, transparent);
    margin: 16px auto 14px;
  }
  .header-sub {
    font-size: 12px;
    color: #b8909a;
    letter-spacing: 2px;
    font-weight: 300;
  }

  /* ─── SECTION ─── */
  .section { margin-bottom: 32px; }
  .section-label {
    font-family: 'Shippori Mincho', serif;
    font-size: 13px;
    color: #9a7080;
    letter-spacing: 3px;
    margin-bottom: 12px;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .section-label::after {
    content: '';
    flex: 1;
    height: 1px;
    background: linear-gradient(90deg, #e8d0d6, transparent);
  }

  /* ─── CARD ─── */
  .card {
    background: rgba(255,255,255,0.85);
    border: 1px solid #edd5db;
    border-radius: 16px;
    padding: 24px;
    backdrop-filter: blur(8px);
    box-shadow: 0 2px 20px rgba(180,120,140,0.08);
  }

  /* ─── SELECT ─── */
  .select-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
    margin-bottom: 12px;
  }
  .select-wrap { position: relative; }
  .select-wrap select {
    width: 100%;
    padding: 12px 36px 12px 14px;
    background: #fff8f9;
    border: 1px solid #dcc0c8;
    border-radius: 10px;
    color: #4a2a38;
    font-family: 'Noto Sans JP', sans-serif;
    font-size: 14px;
    appearance: none;
    cursor: pointer;
    outline: none;
    transition: border-color 0.2s;
  }
  .select-wrap select:focus { border-color: #c4849a; }
  .select-wrap::after {
    content: '▾';
    position: absolute;
    right: 12px; top: 50%;
    transform: translateY(-50%);
    color: #c4849a;
    pointer-events: none;
    font-size: 12px;
  }

  /* ─── LOCATION DISPLAY ─── */
  .location-display {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
    background: #fdf0f3;
    border-radius: 8px;
    margin-top: 4px;
  }
  .location-dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: #d4899a;
    flex-shrink: 0;
  }
  .location-text {
    font-size: 12px;
    color: #9a7080;
    letter-spacing: 0.5px;
  }

  /* ─── BUTTON ─── */
  .btn-gps {
    width: 100%;
    margin-top: 14px;
    padding: 13px;
    background: linear-gradient(135deg, #fff0f4, #fde0e8);
    border: 1.5px solid #d4849a;
    border-radius: 10px;
    color: #9a4060;
    font-family: 'Noto Sans JP', sans-serif;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
    letter-spacing: 1px;
    box-shadow: 0 2px 10px rgba(196,104,126,0.15);
  }
  .btn-gps:hover:not(:disabled) {
    background: linear-gradient(135deg, #fde0e8, #f8c8d8);
    border-color: #b46880;
    color: #6a2040;
    box-shadow: 0 4px 16px rgba(196,104,126,0.25);
    transform: translateY(-1px);
  }
  .btn-gps:active:not(:disabled) { transform: translateY(0); }
  
  /* ロード中のGPSボタンのスタイル */
  .btn-gps:disabled {
    cursor: wait;
    opacity: 0.8;
    background: #fdf0f3;
    border-color: #e8d0d6;
    color: #b8909a;
    animation: pulse-opacity 1.5s ease-in-out infinite;
  }

  /* ─── MAIN ACTION BUTTON ─── */
  .btn-main-wrap {
    text-align: center;
    margin: 40px 0;
  }
  .btn-main-label {
    font-size: 11px;
    color: #b8909a;
    letter-spacing: 2px;
    margin-bottom: 16px;
    font-weight: 300;
  }
  .btn-main {
    position: relative;
    padding: 18px 48px;
    background: linear-gradient(135deg, #e8a0b4, #c4687e, #d4899a);
    background-size: 200% 200%;
    border: none;
    border-radius: 50px;
    color: #fff;
    font-family: 'Shippori Mincho', serif;
    font-size: 18px;
    font-weight: 600;
    letter-spacing: 4px;
    cursor: pointer;
    box-shadow: 0 4px 24px rgba(196,104,126,0.35);
    transition: all 0.3s;
    animation: pulse-soft 3s ease-in-out infinite;
  }
  .btn-main:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 32px rgba(196,104,126,0.45);
    background-position: right center;
  }
  .btn-main:active { transform: translateY(0); }
  .btn-main:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    animation: none;
    transform: none;
  }
  .btn-main-icon {
    display: block;
    font-size: 24px;
    margin-bottom: 4px;
  }

  /* ─── RESULT CARD ─── */
  .result-card {
    background: linear-gradient(135deg, #fff5f7, #ffeef2);
    border: 1px solid #e8c0cc;
    border-radius: 16px;
    padding: 32px 24px;
    text-align: center;
    position: relative;
    overflow: hidden;
  }
  .result-card::before {
    content: '🌸';
    position: absolute;
    font-size: 80px;
    opacity: 0.06;
    top: -10px; right: -10px;
  }
  .result-card::after {
    content: '🌸';
    position: absolute;
    font-size: 60px;
    opacity: 0.06;
    bottom: -10px; left: -10px;
  }
  .result-label {
    font-size: 11px;
    letter-spacing: 3px;
    color: #c4849a;
    margin-bottom: 16px;
    font-weight: 300;
  }
  .result-date {
    font-family: 'Shippori Mincho', serif;
    font-size: 38px;
    font-weight: 800;
    color: #8a3050;
    letter-spacing: 2px;
    line-height: 1.1;
    animation: fadeUp 0.6s ease both;
  }
  .result-note {
    font-size: 11px;
    color: #b8909a;
    margin-top: 12px;
    letter-spacing: 1px;
    line-height: 1.8;
  }
  .result-placeholder {
    font-family: 'Shippori Mincho', serif;
    font-size: 16px;
    color: #d0b0b8;
    letter-spacing: 3px;
  }
  .loading-text {
    font-family: 'Shippori Mincho', serif;
    font-size: 16px;
    color: #c4849a;
    letter-spacing: 3px;
    animation: pulse-soft 1.5s ease infinite;
  }

  /* ─── FOOTER ─── */
  .footer {
    text-align: center;
    margin-top: 48px;
    font-size: 10px;
    color: #d0b8bc;
    letter-spacing: 2px;
  }
`;

export default function App() {
  const [prefKey, setPrefKey] = useState('miyagi');
  const [areaKey, setAreaKey] = useState('');
  const [targetInfo, setTargetInfo] = useState(null);
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isLocating, setIsLocating] = useState(false); // GPS取得中の状態を管理
  const [resultDate, setResultDate] = useState(null);

  const handleAreaChange = (e) => {
    const val = e.target.value;
    setAreaKey(val);
    const selectedArea = LOCATION_DATA[prefKey].areas.find(a => a.id === val);
    if (selectedArea) {
      setTargetInfo({ lat: selectedArea.lat, lon: selectedArea.lon, name: selectedArea.name });
    }
    setResult(null);
    setResultDate(null);
  };

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      alert('お使いのブラウザは位置情報に対応していません。');
      return;
    }
    
    setIsLocating(true); // 取得開始でロード状態をON

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setTargetInfo({ lat: latitude, lon: longitude, name: '現在地 (GPS)' });
        setAreaKey('');
        setResult(null);
        setResultDate(null);
        setIsLocating(false); // 取得完了でロード状態をOFF
      },
      () => {
        alert('位置情報の取得に失敗しました。');
        setIsLocating(false); // 失敗時もロード状態をOFF
      }
    );
  };

  const handleCalculate = async () => {
    if (!targetInfo) {
      alert('エリアを選択するか、現在地を取得してください。');
      return;
    }
    setIsLoading(true);
    setResult(null);
    setResultDate(null);

    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${targetInfo.lat}&longitude=${targetInfo.lon}&daily=temperature_2m_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max&wind_speed_unit=ms&timezone=Asia%2FTokyo&forecast_days=16`;
      const response = await fetch(url);
      const data = await response.json();
      const daily = data.daily;

      let health = 100;
      let dropDate = null;

      for (let i = 0; i < daily.time.length; i++) {
        health -= 10;
        const maxTemp = daily.temperature_2m_max[i];
        const precipProb = daily.precipitation_probability_max[i];
        const precipSum = daily.precipitation_sum[i];
        const maxWind = daily.wind_speed_10m_max[i]; 

        if (maxTemp >= 25) health -= 5;
        else if (maxTemp >= 20) health -= 2;

        const isRaining = precipProb >= 50 || precipSum >= 2.0;
        const isWindy = maxWind >= 5.0;

        if (isRaining) health -= 15;
        if (isWindy) health -= 10;
        if (isRaining && isWindy) health -= 20; 

        if (health <= 0) { dropDate = daily.time[i]; break; }
      }

      if (dropDate) {
        const d = new Date(dropDate);
        const formatted = `${d.getMonth() + 1}月${d.getDate()}日`;
        setResultDate(formatted);
        setResult('date');
      } else {
        setResult('unknown');
      }
    } catch {
      setResult('error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <style>{css}</style>
      <div className="app-wrap">
        {PETALS.map(p => (
          <Petal key={p.id} style={{
            left: p.left,
            animationDuration: p.animationDuration,
            animationDelay: p.animationDelay,
            fontSize: p.fontSize,
          }} />
        ))}

        <div className="app">
          <div className="header">
            <div className="header-kana">SAKURA DROP FORECAST</div>
            <div className="header-title">散り際予報</div>
            <div className="header-divider" />
            <div className="header-sub">満開から、散るまでの日を知る</div>
          </div>

          <div className="section">
            <div className="section-label">観測地点</div>
            <div className="card">
              <div className="select-row">
                <div className="select-wrap">
                  <select
                    value={prefKey}
                    onChange={(e) => {
                      setPrefKey(e.target.value);
                      setAreaKey('');
                      setTargetInfo(null);
                      setResult(null);
                    }}
                  >
                    <option value="miyagi">宮城県</option>
                  </select>
                </div>
                <div className="select-wrap">
                  <select value={areaKey} onChange={handleAreaChange}>
                    <option value="">市区町村を選ぶ</option>
                    {LOCATION_DATA[prefKey]?.areas.map(area => (
                      <option key={area.id} value={area.id}>{area.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="location-display">
                <div className="location-dot" />
                <div className="location-text">
                  {targetInfo ? targetInfo.name : '地点が未選択です'}
                </div>
              </div>

              {/* 変更箇所: disabled状態とテキストの切り替えを追加 */}
              <button 
                className="btn-gps" 
                onClick={handleGetLocation}
                disabled={isLocating}
              >
                {isLocating ? '⏳ 現在地を取得しています...' : '📍 現在地から自動取得する'}
              </button>
            </div>
          </div>

          <div className="btn-main-wrap">
            <div className="btn-main-label">対象の桜が満開になったら押してください</div>
            <button
              className="btn-main"
              onClick={handleCalculate}
              disabled={isLoading}
            >
              <span className="btn-main-icon">🌸</span>
              本日を満開とする
            </button>
          </div>

          <div className="section">
            <div className="section-label">落花予測</div>
            <div className="result-card">
              {isLoading ? (
                <div className="loading-text">予測しています…</div>
              ) : result === 'date' ? (
                <>
                  <div className="result-label">落花予定日</div>
                  <div className="result-date">{resultDate}</div>
                  <div className="result-note">
                    気温・降水・風速データをもとにした推定日です。<br />
                    実際の散り際は天候により前後します。
                  </div>
                </>
              ) : result === 'unknown' ? (
                <>
                  <div className="result-label">落花予定日</div>
                  <div className="result-date" style={{ fontSize: '22px', color: '#b8909a' }}>16日以上先</div>
                  <div className="result-note">予測期間内に落花条件を検出できませんでした。</div>
                </>
              ) : result === 'error' ? (
                <div className="result-placeholder">データ取得に失敗しました</div>
              ) : (
                <div className="result-placeholder">— 満開を記録すると表示されます —</div>
              )}
            </div>
          </div>

          <div className="footer">
            気象データ提供: Open-Meteo · 予測は参考値です
          </div>
        </div>
      </div>
    </>
  );
}