import { useState, useMemo } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts";

const rawData = [{"date":"2020-01-02","value":1809.9},{"date":"2020-01-09","value":1813.1},{"date":"2020-01-16","value":1864.8},{"date":"2020-01-23","value":1861.4},{"date":"2020-02-03","value":1754.7},{"date":"2020-02-10","value":1827.4},{"date":"2020-02-17","value":1862.2},{"date":"2020-02-24","value":1724.6},{"date":"2020-03-02","value":1666.3},{"date":"2020-03-09","value":1628.0},{"date":"2020-03-16","value":1410.4},{"date":"2020-03-23","value":1221.4},{"date":"2020-03-30","value":1429.2},{"date":"2020-04-06","value":1504.0},{"date":"2020-04-13","value":1530.5},{"date":"2020-04-21","value":1581.7},{"date":"2020-04-28","value":1623.8},{"date":"2020-05-08","value":1645.9},{"date":"2020-05-15","value":1634.4},{"date":"2020-05-22","value":1674.3},{"date":"2020-05-29","value":1718.5},{"date":"2020-06-05","value":1842.2},{"date":"2020-06-12","value":1809.1},{"date":"2020-06-19","value":1815.1},{"date":"2020-06-26","value":1815.7},{"date":"2020-07-03","value":1837.4},{"date":"2020-07-10","value":1847.3},{"date":"2020-07-17","value":1887.3},{"date":"2020-07-24","value":1893.9},{"date":"2020-07-31","value":1938.3},{"date":"2020-08-07","value":2034.8},{"date":"2020-08-14","value":2063.0},{"date":"2020-08-24","value":1998.2},{"date":"2020-08-31","value":2014.7},{"date":"2020-09-07","value":2069.6},{"date":"2020-09-14","value":2116.5},{"date":"2020-09-21","value":2078.3},{"date":"2020-09-28","value":2006.7},{"date":"2020-10-08","value":2083.9},{"date":"2020-10-16","value":2042.0},{"date":"2020-10-23","value":2040.7},{"date":"2020-10-30","value":1969.6},{"date":"2020-11-06","value":2097.6},{"date":"2020-11-13","value":2159.1},{"date":"2020-11-20","value":2215.9},{"date":"2020-11-27","value":2284.1},{"date":"2020-12-04","value":2362.6},{"date":"2020-12-11","value":2398.3},{"date":"2020-12-18","value":2406.9},{"date":"2020-12-28","value":2421.6},{"date":"2021-01-06","value":2572.4},{"date":"2021-01-13","value":2694.4},{"date":"2021-01-20","value":2669.7},{"date":"2021-01-27","value":2681.6},{"date":"2021-02-03","value":2682.4},{"date":"2021-02-10","value":2662.0},{"date":"2021-02-19","value":2665.2},{"date":"2021-02-26","value":2574.3},{"date":"2021-03-08","value":2554.7},{"date":"2021-03-15","value":2601.3},{"date":"2021-03-22","value":2624.8},{"date":"2021-03-29","value":2628.2},{"date":"2021-04-05","value":2693.3},{"date":"2021-04-12","value":2722.6},{"date":"2021-04-19","value":2779.7},{"date":"2021-04-26","value":2796.1},{"date":"2021-05-03","value":2702.6},{"date":"2021-05-11","value":2785.0},{"date":"2021-05-18","value":2755.6},{"date":"2021-05-26","value":2754.7},{"date":"2021-06-02","value":2799.7},{"date":"2021-06-09","value":2796.0},{"date":"2021-06-16","value":2850.7},{"date":"2021-06-23","value":2853.8},{"date":"2021-06-30","value":2876.4},{"date":"2021-07-07","value":2880.4},{"date":"2021-07-14","value":2861.9},{"date":"2021-07-21","value":2830.6},{"date":"2021-07-28","value":2840.9},{"date":"2021-08-04","value":2875.4},{"date":"2021-08-11","value":2894.1},{"date":"2021-08-19","value":2773.2},{"date":"2021-08-26","value":2813.6},{"date":"2021-09-02","value":2864.5},{"date":"2021-09-09","value":2817.9},{"date":"2021-09-16","value":2832.7},{"date":"2021-09-28","value":2811.1},{"date":"2021-10-06","value":2618.7},{"date":"2021-10-14","value":2710.8},{"date":"2021-10-21","value":2727.0},{"date":"2021-10-28","value":2730.6},{"date":"2021-11-04","value":2741.5},{"date":"2021-11-11","value":2692.5},{"date":"2021-11-18","value":2729.6},{"date":"2021-11-25","value":2745.4},{"date":"2021-12-02","value":2711.6},{"date":"2021-12-09","value":2796.8},{"date":"2021-12-16","value":2773.3},{"date":"2021-12-23","value":2763.6},{"date":"2021-12-30","value":2766.4},{"date":"2022-01-07","value":2731.1},{"date":"2022-01-14","value":2695.1},{"date":"2022-01-21","value":2612.7},{"date":"2022-01-28","value":2567.0},{"date":"2022-02-09","value":2670.5},{"date":"2022-02-16","value":2623.4},{"date":"2022-02-23","value":2618.3},{"date":"2022-03-03","value":2658.3},{"date":"2022-03-11","value":2579.9},{"date":"2022-03-18","value":2631.0},{"date":"2022-03-25","value":2655.0},{"date":"2022-04-01","value":2665.8},{"date":"2022-04-08","value":2631.2},{"date":"2022-04-15","value":2622.7},{"date":"2022-04-22","value":2628.9},{"date":"2022-04-29","value":2611.1},{"date":"2022-05-09","value":2525.2},{"date":"2022-05-16","value":2510.7},{"date":"2022-05-23","value":2563.8},{"date":"2022-05-30","value":2583.4},{"date":"2022-06-08","value":2545.9},{"date":"2022-06-15","value":2364.2},{"date":"2022-06-22","value":2252.9},{"date":"2022-06-29","value":2289.6},{"date":"2022-07-06","value":2209.9},{"date":"2022-07-13","value":2248.1},{"date":"2022-07-20","value":2311.9},{"date":"2022-07-27","value":2336.5},{"date":"2022-08-03","value":2384.8},{"date":"2022-08-10","value":2402.9},{"date":"2022-08-18","value":2428.1},{"date":"2022-08-25","value":2393.1},{"date":"2022-09-01","value":2332.0},{"date":"2022-09-08","value":2300.4},{"date":"2022-09-19","value":2263.3},{"date":"2022-09-26","value":2125.4},{"date":"2022-10-04","value":2119.2},{"date":"2022-10-12","value":2102.6},{"date":"2022-10-19","value":2142.6},{"date":"2022-10-26","value":2148.5},{"date":"2022-11-02","value":2226.8},{"date":"2022-11-09","value":2305.3},{"date":"2022-11-16","value":2362.3},{"date":"2022-11-23","value":2305.3},{"date":"2022-11-30","value":2349.9},{"date":"2022-12-07","value":2272.1},{"date":"2022-12-14","value":2290.8},{"date":"2022-12-21","value":2222.9},{"date":"2022-12-28","value":2176.0},{"date":"2023-01-05","value":2159.2},{"date":"2023-01-12","value":2254.3},{"date":"2023-01-19","value":2265.9},{"date":"2023-01-30","value":2337.5},{"date":"2023-02-06","value":2339.7},{"date":"2023-02-13","value":2356.5},{"date":"2023-02-20","value":2366.6},{"date":"2023-02-27","value":2319.7},{"date":"2023-03-07","value":2387.7},{"date":"2023-03-14","value":2264.9},{"date":"2023-03-21","value":2316.1},{"date":"2023-03-28","value":2370.0},{"date":"2023-04-04","value":2423.1},{"date":"2023-04-11","value":2500.2},{"date":"2023-04-18","value":2525.3},{"date":"2023-04-25","value":2421.6},{"date":"2023-05-03","value":2433.9},{"date":"2023-05-11","value":2416.6},{"date":"2023-05-18","value":2442.0},{"date":"2023-05-25","value":2481.3},{"date":"2023-06-02","value":2531.3},{"date":"2023-06-12","value":2565.3},{"date":"2023-06-19","value":2550.7},{"date":"2023-06-26","value":2523.3},{"date":"2023-07-03","value":2543.7},{"date":"2023-07-10","value":2464.2},{"date":"2023-07-17","value":2560.5},{"date":"2023-07-24","value":2584.0},{"date":"2023-07-31","value":2588.9},{"date":"2023-08-07","value":2528.4},{"date":"2023-08-14","value":2521.1},{"date":"2023-08-22","value":2471.1},{"date":"2023-08-29","value":2511.8},{"date":"2023-09-05","value":2539.7},{"date":"2023-09-12","value":2490.7},{"date":"2023-09-19","value":2501.2},{"date":"2023-09-26","value":2392.7},{"date":"2023-10-10","value":2330.1},{"date":"2023-10-17","value":2389.7},{"date":"2023-10-24","value":2309.6},{"date":"2023-10-31","value":2200.7},{"date":"2023-11-07","value":2380.2},{"date":"2023-11-14","value":2355.5},{"date":"2023-11-21","value":2434.0},{"date":"2023-11-28","value":2443.3},{"date":"2023-12-05","value":2420.8},{"date":"2023-12-12","value":2469.3},{"date":"2023-12-19","value":2506.6},{"date":"2023-12-27","value":2546.9},{"date":"2024-01-05","value":2529.9},{"date":"2024-01-12","value":2480.8},{"date":"2024-01-19","value":2425.3},{"date":"2024-01-26","value":2427.6},{"date":"2024-02-02","value":2525.7},{"date":"2024-02-13","value":2571.1},{"date":"2024-02-20","value":2589.5},{"date":"2024-02-27","value":2558.2},{"date":"2024-03-06","value":2579.3},{"date":"2024-03-13","value":2631.7},{"date":"2024-03-20","value":2629.9},{"date":"2024-03-27","value":2695.7},{"date":"2024-04-03","value":2642.5},{"date":"2024-04-11","value":2631.2},{"date":"2024-04-18","value":2568.7},{"date":"2024-04-25","value":2562.3},{"date":"2024-05-03","value":2608.6},{"date":"2024-05-13","value":2650.8},{"date":"2024-05-21","value":2643.0},{"date":"2024-05-28","value":2645.1},{"date":"2024-06-04","value":2592.4},{"date":"2024-06-12","value":2656.7},{"date":"2024-06-19","value":2708.1},{"date":"2024-06-26","value":2695.1},{"date":"2024-07-03","value":2695.7},{"date":"2024-07-10","value":2767.9},{"date":"2024-07-17","value":2739.3},{"date":"2024-07-24","value":2660.4},{"date":"2024-07-31","value":2666.0},{"date":"2024-08-07","value":2474.8},{"date":"2024-08-14","value":2551.4},{"date":"2024-08-22","value":2600.8},{"date":"2024-08-29","value":2556.3},{"date":"2024-09-05","value":2468.9},{"date":"2024-09-12","value":2467.4},{"date":"2024-09-24","value":2534.1},{"date":"2024-10-02","value":2477.4},{"date":"2024-10-11","value":2507.5},{"date":"2024-10-18","value":2496.5},{"date":"2024-10-25","value":2473.2},{"date":"2024-11-01","value":2444.0},{"date":"2024-11-08","value":2464.9},{"date":"2024-11-15","value":2318.4},{"date":"2024-11-22","value":2384.6},{"date":"2024-11-29","value":2347.7},{"date":"2024-12-06","value":2316.6},{"date":"2024-12-13","value":2387.3},{"date":"2024-12-20","value":2299.7},{"date":"2024-12-30","value":2302.8},{"date":"2025-01-08","value":2424.3},{"date":"2025-01-15","value":2398.5},{"date":"2025-01-22","value":2448.7},{"date":"2025-02-04","value":2391.0},{"date":"2025-02-11","value":2460.2},{"date":"2025-02-18","value":2546.1},{"date":"2025-02-25","value":2548.9},{"date":"2025-03-05","value":2477.2},{"date":"2025-03-12","value":2483.1},{"date":"2025-03-19","value":2535.9},{"date":"2025-03-26","value":2538.7},{"date":"2025-04-02","value":2407.8},{"date":"2025-04-09","value":2214.5},{"date":"2025-04-16","value":2368.6},{"date":"2025-04-23","value":2445.7},{"date":"2025-04-30","value":2465.9},{"date":"2025-05-12","value":2512.2},{"date":"2025-05-19","value":2502.0},{"date":"2025-05-26","value":2540.7},{"date":"2025-06-02","value":2594.4},{"date":"2025-06-11","value":2788.7},{"date":"2025-06-18","value":2837.4},{"date":"2025-06-25","value":2957.0},{"date":"2025-07-02","value":2922.0},{"date":"2025-07-09","value":2973.8},{"date":"2025-07-16","value":3030.7},{"date":"2025-07-23","value":3031.0},{"date":"2025-07-30","value":3085.8},{"date":"2025-08-06","value":3042.7},{"date":"2025-08-13","value":3071.3},{"date":"2025-08-21","value":2987.3},{"date":"2025-08-28","value":3041.0},{"date":"2025-09-04","value":3050.0},{"date":"2025-09-11","value":3182.2},{"date":"2025-09-18","value":3290.6},{"date":"2025-09-25","value":3297.8},{"date":"2025-10-02","value":3365.7},{"date":"2025-10-16","value":3534.7},{"date":"2025-10-23","value":3618.3},{"date":"2025-10-30","value":3826.2},{"date":"2025-11-06","value":3777.1},{"date":"2025-11-13","value":3907.7},{"date":"2025-11-20","value":3761.1},{"date":"2025-11-27","value":3753.9},{"date":"2025-12-04","value":3820.0},{"date":"2025-12-11","value":3891.7},{"date":"2025-12-18","value":3783.3},{"date":"2025-12-26","value":3907.6},{"date":"2026-01-06","value":4255.1},{"date":"2026-01-13","value":4387.9},{"date":"2026-01-20","value":4564.7},{"date":"2026-01-27","value":4787.3},{"date":"2026-02-03","value":4988.8},{"date":"2026-02-10","value":4978.3},{"date":"2026-02-20","value":5424.8},{"date":"2026-02-27","value":5801.0},{"date":"2026-03-09","value":4938.0},{"date":"2026-03-16","value":5211.3},{"date":"2026-03-23","value":5066.5},{"date":"2026-03-30","value":4962.4},{"date":"2026-04-06","value":5072.9},{"date":"2026-04-10","value":5434.3}];

const yearColors = {
  2020: "#ef4444",
  2021: "#f97316",
  2022: "#eab308",
  2023: "#22c55e",
  2024: "#3b82f6",
  2025: "#8b5cf6",
  2026: "#ec4899",
};

const keyEvents = [
  { date: "2020-03-23", label: "COVID-19 저점", value: 1221.4 },
  { date: "2021-06-30", label: "2021 상반기 고점", value: 2876.4 },
  { date: "2022-09-26", label: "긴축 사이클 저점", value: 2125.4 },
  { date: "2025-06-25", label: "2025 상승 전환", value: 2957.0 },
  { date: "2026-02-27", label: "사상 최고", value: 5801.0 },
];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const d = payload[0].payload;
    return (
      <div className="bg-gray-900 text-white px-3 py-2 rounded-lg shadow-lg text-sm">
        <p className="font-semibold">{d.date}</p>
        <p className="text-blue-300">{d.value.toLocaleString()}조원</p>
      </div>
    );
  }
  return null;
};

export default function KospiChart() {
  const [hoveredYear, setHoveredYear] = useState(null);

  const data = useMemo(() => rawData.map(d => ({
    ...d,
    year: parseInt(d.date.substring(0, 4)),
    label: d.date.substring(2, 7).replace("-", "/"),
  })), []);

  const stats = useMemo(() => {
    const first = data[0].value;
    const last = data[data.length - 1].value;
    const min = Math.min(...data.map(d => d.value));
    const max = Math.max(...data.map(d => d.value));
    const change = ((last - first) / first * 100).toFixed(1);
    const years = (new Date(data[data.length - 1].date) - new Date(data[0].date)) / (365.25 * 24 * 60 * 60 * 1000);
    const cagr = ((Math.pow(last / first, 1 / years) - 1) * 100).toFixed(1);
    return { first, last, min, max, change, cagr };
  }, [data]);

  const filteredData = useMemo(() => {
    if (hoveredYear === null) return data;
    return data.filter(d => d.year === hoveredYear);
  }, [data, hoveredYear]);

  const ticks = useMemo(() => {
    const years = [2020, 2021, 2022, 2023, 2024, 2025, 2026];
    return years.map(y => {
      const item = data.find(d => d.year === y);
      return item ? item.date : null;
    }).filter(Boolean);
  }, [data]);

  return (
    <div className="bg-gray-950 min-h-screen p-6 text-white">
      <div className="max-w-5xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-white mb-1">
            KRX 상장 종목 총 시가총액 추이
          </h1>
          <p className="text-gray-400 text-sm">
            2,893개 전종목 시가총액 합산 기준 (KOSPI 지수 근사) &middot; 2020.01 ~ 2026.04
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6 sm:grid-cols-4">
          {[
            { label: "시작", val: `${stats.first.toLocaleString()}조`, sub: "2020.01" },
            { label: "현재", val: `${stats.last.toLocaleString()}조`, sub: "2026.04" },
            { label: "누적 수익률", val: `+${stats.change}%`, sub: `CAGR ${stats.cagr}%` },
            { label: "최저 / 최고", val: `${stats.min.toLocaleString()} / ${stats.max.toLocaleString()}`, sub: "조원" },
          ].map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-lg p-3">
              <p className="text-xs text-gray-400">{s.label}</p>
              <p className="text-lg font-bold text-white">{s.val}</p>
              <p className="text-xs text-gray-500">{s.sub}</p>
            </div>
          ))}
        </div>

        <div className="bg-gray-900 rounded-xl p-4 mb-4">
          <ResponsiveContainer width="100%" height={420}>
            <AreaChart data={hoveredYear ? filteredData : data} margin={{ top: 10, right: 20, left: 10, bottom: 5 }}>
              <defs>
                <linearGradient id="colorGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis
                dataKey="date"
                tick={{ fill: "#9ca3af", fontSize: 11 }}
                tickFormatter={(v) => v.substring(0, 4)}
                ticks={hoveredYear ? undefined : ticks}
                stroke="#4b5563"
              />
              <YAxis
                tick={{ fill: "#9ca3af", fontSize: 11 }}
                tickFormatter={(v) => `${v.toLocaleString()}`}
                stroke="#4b5563"
                domain={hoveredYear ? ["auto", "auto"] : [1000, 6000]}
                width={55}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#3b82f6"
                strokeWidth={2}
                fill="url(#colorGrad)"
                dot={false}
                animationDuration={1000}
              />
              {!hoveredYear && keyEvents.map((evt, i) => (
                <ReferenceLine
                  key={i}
                  x={evt.date}
                  stroke="#f59e0b"
                  strokeDasharray="4 4"
                  strokeOpacity={0.6}
                />
              ))}
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="flex flex-wrap gap-2 mb-6 items-center">
          <span className="text-xs text-gray-500 mr-2">연도 필터:</span>
          {Object.entries(yearColors).map(([y, c]) => (
            <button
              key={y}
              onClick={() => setHoveredYear(hoveredYear === parseInt(y) ? null : parseInt(y))}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                hoveredYear === parseInt(y)
                  ? "ring-2 ring-white text-white"
                  : hoveredYear === null
                  ? "text-white opacity-80 hover:opacity-100"
                  : "text-gray-500 opacity-40"
              }`}
              style={{ backgroundColor: hoveredYear === parseInt(y) || hoveredYear === null ? c : "#374151" }}
            >
              {y}
            </button>
          ))}
          {hoveredYear && (
            <button
              onClick={() => setHoveredYear(null)}
              className="px-3 py-1 rounded-full text-xs bg-gray-700 text-gray-300 hover:bg-gray-600"
            >
              전체 보기
            </button>
          )}
        </div>

        <div className="bg-gray-900 rounded-xl p-4">
          <h2 className="text-sm font-semibold text-gray-300 mb-3">주요 이벤트</h2>
          <div className="space-y-2">
            {keyEvents.map((evt, i) => (
              <div key={i} className="flex items-center gap-3 text-sm">
                <span className="text-yellow-400 font-mono text-xs w-24 shrink-0">{evt.date}</span>
                <span className="text-gray-300">{evt.label}</span>
                <span className="text-blue-400 font-semibold ml-auto">{evt.value.toLocaleString()}조원</span>
              </div>
            ))}
          </div>
        </div>

        <p className="text-xs text-gray-600 mt-4 text-center">
          데이터 출처: KRX 2,893개 상장종목 일간 OHLCV &middot; 시가총액(Marcap) 합산 기준 &middot; 단위: 조원(KRW)
        </p>
      </div>
    </div>
  );
}