import { useState } from "react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine, BarChart, Bar, Cell, Legend
} from "recharts";

// ── War events with KOSPI data ──
const wars = [
  {
    id: "gulf",
    name: "걸프전",
    period: "1990.08 ~ 1991.02",
    flag: "🇰🇼",
    trigger: "이라크의 쿠웨이트 침공",
    preLevel: "약 900pt",
    dropPct: -23,
    lowPoint: "약 600pt (1992년)",
    recoveryDays: "약 18개월",
    oneMonth: null,
    note: "코스피 900→600대 붕괴. 유가 급등과 글로벌 경기 침체 겹침. 1992년 외국인 투자자 유입으로 회복 시작.",
    source: "historical",
    hasChart: false,
  },
  {
    id: "911",
    name: "9·11 테러",
    period: "2001.09.11",
    flag: "🇺🇸",
    trigger: "알카에다 미국 본토 공격",
    preLevel: "540.57pt",
    dropPct: -12.0,
    lowPoint: "475.60pt (9/12, 하루 만에)",
    recoveryDays: "42일",
    oneMonth: "+12.2%",
    note: "하루 만에 -12.02% 급락(역대급). 그러나 42일 만에 테러 직전 수준 완전 회복.",
    source: "historical",
    hasChart: false,
  },
  {
    id: "iraq",
    name: "이라크 전쟁",
    period: "2003.03.20 ~",
    flag: "🇮🇶",
    trigger: "미국의 이라크 침공",
    preLevel: "약 560pt",
    dropPct: -5,
    lowPoint: "535pt (3/31)",
    recoveryDays: "18일",
    oneMonth: "+7.5%",
    note: "전쟁 발발 당일 오히려 +4.9% 상승(불확실성 해소). '카드채 대란'과 겹쳐 더 큰 하락(-46%)이 왔으나 전쟁 자체 영향은 제한적.",
    source: "historical",
    hasChart: false,
  },
  {
    id: "ukraine",
    name: "러시아-우크라이나 전쟁",
    period: "2022.02.24 ~",
    flag: "🇺🇦",
    trigger: "러시아의 우크라이나 전면 침공",
    preLevel: "2,618조원",
    dropPct: -2.7,
    lowPoint: "2,547조원 (당일)",
    recoveryDays: "5일",
    oneMonth: "+1.4%",
    threeMonth: "-2.1%",
    sixMonth: "-10.3%",
    yearLow: "-21.3% (10월, 글로벌 긴축과 겹침)",
    note: "초기 충격은 5일 만에 회복. 그러나 이후 미 연준 긴축 + 에너지 가격 폭등 복합 작용으로 10월까지 장기 하락세.",
    source: "actual_data",
    hasChart: true,
    chartData: [
      {d:"02/18",v:2639},{d:"02/21",v:2640},{d:"02/22",v:2603},{d:"02/23",v:2618},
      {d:"02/24",v:2547,event:"개전"},{d:"02/25",v:2582},{d:"02/28",v:2604},
      {d:"03/02",v:2615},{d:"03/03",v:2658},{d:"03/07",v:2568},{d:"03/08",v:2540},
      {d:"03/11",v:2580},{d:"03/15",v:2537},{d:"03/18",v:2631},{d:"03/23",v:2656},
      {d:"03/25",v:2655},{d:"03/31",v:2682},{d:"04/08",v:2631},{d:"04/15",v:2623},
      {d:"04/29",v:2611},{d:"05/16",v:2511},{d:"05/30",v:2583},{d:"06/15",v:2364},
      {d:"06/29",v:2290},{d:"07/13",v:2248},{d:"07/27",v:2337},{d:"08/10",v:2403},
      {d:"08/25",v:2393},{d:"09/08",v:2300},{d:"09/26",v:2125},{d:"10/12",v:2103},
      {d:"10/13",v:2061,event:"저점"},{d:"10/26",v:2149},{d:"11/09",v:2305},{d:"11/30",v:2350},
    ],
  },
  {
    id: "hamas",
    name: "이스라엘-하마스 전쟁",
    period: "2023.10.07 ~",
    flag: "🇮🇱",
    trigger: "하마스의 이스라엘 기습 공격",
    preLevel: "2,347조원",
    dropPct: -6.2,
    lowPoint: "2,201조원 (10/31)",
    recoveryDays: "약 25일",
    oneMonth: "+3.7%",
    threeMonth: "+7.8%",
    note: "10월 말 저점 후 빠르게 반등. 1개월 후 전쟁 직전 수준 회복, 3개월 후 +7.8%. 전형적인 '단기 충격 → 빠른 회복' 패턴.",
    source: "actual_data",
    hasChart: true,
    chartData: [
      {d:"10/06",v:2347},{d:"10/10",v:2330,event:"개전"},{d:"10/12",v:2415},
      {d:"10/17",v:2390},{d:"10/20",v:2295},{d:"10/24",v:2310},{d:"10/26",v:2221},
      {d:"10/31",v:2201,event:"저점"},{d:"11/03",v:2298},{d:"11/06",v:2434},
      {d:"11/14",v:2356},{d:"11/21",v:2434},{d:"11/28",v:2443},{d:"12/05",v:2421},
      {d:"12/12",v:2469},{d:"12/19",v:2507},{d:"12/27",v:2547},{d:"01/05",v:2530},
      {d:"01/12",v:2481},{d:"01/19",v:2425},
    ],
  },
  {
    id: "iran",
    name: "미국-이란 전쟁",
    period: "2026.02.28 ~",
    flag: "🇮🇷",
    trigger: "미·이스라엘 합동 이란 공습 (에픽 퓨리 작전)",
    preLevel: "5,801조원",
    dropPct: -18.4,
    lowPoint: "4,733조원 (3/4)",
    recoveryDays: "진행 중 (약 41일 경과)",
    oneMonth: "-12.4%",
    note: "역대급 충격. 단 4영업일 만에 -18.4% 급락(서킷브레이커 발동). 유가 급등 + 원/달러 1,517원(17년 최고) + 외국인 30조 순매도. 4/10 기준 5,434조원으로 전쟁 직전 대비 -6.3%. 미·이란 종전 협상 기대감에 회복 중.",
    source: "actual_data",
    hasChart: true,
    chartData: [
      {d:"02/20",v:5425},{d:"02/27",v:5801,event:"직전 고점"},
      {d:"03/03",v:5394},{d:"03/04",v:4733,event:"저점(-18.4%)"},{d:"03/05",v:5218},
      {d:"03/09",v:4938},{d:"03/11",v:5258},{d:"03/13",v:5165},
      {d:"03/16",v:5211},{d:"03/18",v:5535},{d:"03/20",v:5411},
      {d:"03/23",v:5067},{d:"03/26",v:5132},{d:"03/30",v:4962},
      {d:"03/31",v:4745},{d:"04/01",v:5133},{d:"04/03",v:5020},
      {d:"04/06",v:5073},{d:"04/08",v:5444},{d:"04/10",v:5434,event:"최신"},
    ],
  },
];

// ── Summary comparison bar data ──
const comparisonData = [
  { name: "걸프전\n(1990)", drop: -23, recovery: 540, color: "#ef4444" },
  { name: "9·11\n(2001)", drop: -12, recovery: 42, color: "#f97316" },
  { name: "이라크전\n(2003)", drop: -5, recovery: 18, color: "#eab308" },
  { name: "러-우전쟁\n(2022)", drop: -2.7, recovery: 5, color: "#22c55e" },
  { name: "하마스전쟁\n(2023)", drop: -6.2, recovery: 25, color: "#3b82f6" },
  { name: "이란전쟁\n(2026)", drop: -18.4, recovery: 41, color: "#8b5cf6" },
];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const d = payload[0].payload;
    return (
      <div className="bg-gray-900 text-white px-3 py-2 rounded-lg shadow-lg text-sm border border-gray-700">
        <p className="font-mono text-xs text-gray-400">{d.d}</p>
        <p className="text-blue-300 font-semibold">{d.v.toLocaleString()}조원</p>
        {d.event && <p className="text-yellow-400 text-xs mt-1">{d.event}</p>}
      </div>
    );
  }
  return null;
};

const MiniChart = ({ data, color }) => (
  <ResponsiveContainer width="100%" height={180}>
    <AreaChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
      <defs>
        <linearGradient id={`grad-${color}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="5%" stopColor={color} stopOpacity={0.3} />
          <stop offset="95%" stopColor={color} stopOpacity={0.02} />
        </linearGradient>
      </defs>
      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
      <XAxis dataKey="d" tick={{ fill: "#9ca3af", fontSize: 9 }} stroke="#4b5563" interval="preserveStartEnd" />
      <YAxis tick={{ fill: "#9ca3af", fontSize: 9 }} stroke="#4b5563" domain={["auto", "auto"]} width={45} tickFormatter={v => v.toLocaleString()} />
      <Tooltip content={<CustomTooltip />} />
      <Area type="monotone" dataKey="v" stroke={color} strokeWidth={2} fill={`url(#grad-${color})`} dot={false} />
      {data.filter(d => d.event).map((d, i) => (
        <ReferenceLine key={i} x={d.d} stroke="#f59e0b" strokeDasharray="4 4" strokeOpacity={0.7} />
      ))}
    </AreaChart>
  </ResponsiveContainer>
);

export default function WarKospiAnalysis() {
  const [selectedWar, setSelectedWar] = useState("iran");
  const selected = wars.find(w => w.id === selectedWar);

  return (
    <div className="bg-gray-950 min-h-screen p-4 text-white">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold mb-1">주요 전쟁 이후 코스피 지수 반응 분석</h1>
          <p className="text-gray-400 text-sm">1990년 걸프전부터 2026년 이란 전쟁까지 6개 주요 분쟁의 코스피 영향 비교</p>
        </div>

        {/* Key Insight Box */}
        <div className="bg-blue-900 bg-opacity-30 border border-blue-700 rounded-xl p-4 mb-6">
          <h2 className="text-sm font-semibold text-blue-300 mb-2">핵심 발견</h2>
          <p className="text-sm text-gray-300 leading-relaxed">
            2000년 이후 6건의 중동/국제 분쟁에서 코스피는 <span className="text-yellow-400 font-semibold">발발 직후 평균 -7.6% 하락</span> 후,
            <span className="text-green-400 font-semibold"> 1개월 뒤 모두 상승 전환</span>하는 패턴을 보였습니다 (한국경제신문 분석).
            다만 2022년, 2026년처럼 <span className="text-red-400">에너지 공급망 교란이 동반</span>될 경우 회복이 수개월로 길어지는 특수성이 있습니다.
          </p>
        </div>

        {/* Comparison Charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-gray-900 rounded-xl p-4">
            <h3 className="text-xs font-semibold text-gray-400 mb-3">초기 최대 하락률 (%)</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={comparisonData} margin={{ top: 5, right: 5, left: -10, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="name" tick={{ fill: "#9ca3af", fontSize: 9 }} stroke="#4b5563" interval={0} />
                <YAxis tick={{ fill: "#9ca3af", fontSize: 10 }} stroke="#4b5563" />
                <Tooltip
                  formatter={(v) => [`${v}%`, "하락률"]}
                  contentStyle={{ background: "#1f2937", border: "1px solid #374151", borderRadius: 8, fontSize: 12 }}
                  labelStyle={{ color: "#9ca3af" }}
                  itemStyle={{ color: "#ef4444" }}
                />
                <Bar dataKey="drop" radius={[4, 4, 0, 0]}>
                  {comparisonData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-gray-900 rounded-xl p-4">
            <h3 className="text-xs font-semibold text-gray-400 mb-3">회복 소요 기간 (일)</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={comparisonData} margin={{ top: 5, right: 5, left: -10, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="name" tick={{ fill: "#9ca3af", fontSize: 9 }} stroke="#4b5563" interval={0} />
                <YAxis tick={{ fill: "#9ca3af", fontSize: 10 }} stroke="#4b5563" />
                <Tooltip
                  formatter={(v) => [`${v}일`, "회복기간"]}
                  contentStyle={{ background: "#1f2937", border: "1px solid #374151", borderRadius: 8, fontSize: 12 }}
                  labelStyle={{ color: "#9ca3af" }}
                  itemStyle={{ color: "#3b82f6" }}
                />
                <Bar dataKey="recovery" radius={[4, 4, 0, 0]}>
                  {comparisonData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* War Selector */}
        <div className="flex flex-wrap gap-2 mb-4">
          {wars.map(w => (
            <button
              key={w.id}
              onClick={() => setSelectedWar(w.id)}
              className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                selectedWar === w.id
                  ? "bg-blue-600 text-white ring-2 ring-blue-400"
                  : "bg-gray-800 text-gray-400 hover:bg-gray-700"
              }`}
            >
              {w.flag} {w.name}
            </button>
          ))}
        </div>

        {/* Selected War Detail */}
        {selected && (
          <div className="bg-gray-900 rounded-xl p-5 mb-6">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">{selected.flag}</span>
              <div>
                <h2 className="text-lg font-bold">{selected.name}</h2>
                <p className="text-xs text-gray-400">{selected.period}</p>
              </div>
              <div className="ml-auto text-right">
                <p className="text-2xl font-bold text-red-400">{selected.dropPct}%</p>
                <p className="text-xs text-gray-500">최대 하락률</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4 sm:grid-cols-4">
              <div className="bg-gray-800 rounded-lg p-3">
                <p className="text-xs text-gray-500">발발 원인</p>
                <p className="text-sm text-white">{selected.trigger}</p>
              </div>
              <div className="bg-gray-800 rounded-lg p-3">
                <p className="text-xs text-gray-500">직전 수준</p>
                <p className="text-sm text-white font-semibold">{selected.preLevel}</p>
              </div>
              <div className="bg-gray-800 rounded-lg p-3">
                <p className="text-xs text-gray-500">저점</p>
                <p className="text-sm text-red-400 font-semibold">{selected.lowPoint}</p>
              </div>
              <div className="bg-gray-800 rounded-lg p-3">
                <p className="text-xs text-gray-500">회복 기간</p>
                <p className="text-sm text-green-400 font-semibold">{selected.recoveryDays}</p>
              </div>
            </div>

            {(selected.oneMonth || selected.threeMonth || selected.sixMonth) && (
              <div className="flex gap-3 mb-4">
                {selected.oneMonth && (
                  <div className="bg-gray-800 rounded-lg px-3 py-2">
                    <p className="text-xs text-gray-500">1개월 후</p>
                    <p className={`text-sm font-bold ${selected.oneMonth.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>{selected.oneMonth}</p>
                  </div>
                )}
                {selected.threeMonth && (
                  <div className="bg-gray-800 rounded-lg px-3 py-2">
                    <p className="text-xs text-gray-500">3개월 후</p>
                    <p className={`text-sm font-bold ${selected.threeMonth.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>{selected.threeMonth}</p>
                  </div>
                )}
                {selected.sixMonth && (
                  <div className="bg-gray-800 rounded-lg px-3 py-2">
                    <p className="text-xs text-gray-500">6개월 후</p>
                    <p className={`text-sm font-bold ${selected.sixMonth.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>{selected.sixMonth}</p>
                  </div>
                )}
                {selected.yearLow && (
                  <div className="bg-gray-800 rounded-lg px-3 py-2">
                    <p className="text-xs text-gray-500">연중 저점</p>
                    <p className="text-sm font-bold text-red-400">{selected.yearLow}</p>
                  </div>
                )}
              </div>
            )}

            {selected.hasChart && selected.chartData && (
              <div className="mb-4">
                <MiniChart
                  data={selected.chartData}
                  color={selected.id === "iran" ? "#8b5cf6" : selected.id === "ukraine" ? "#22c55e" : "#3b82f6"}
                />
              </div>
            )}

            <div className="bg-gray-800 rounded-lg p-3">
              <p className="text-xs text-gray-500 mb-1">분석 노트</p>
              <p className="text-sm text-gray-300 leading-relaxed">{selected.note}</p>
            </div>

            {selected.source === "actual_data" && (
              <p className="text-xs text-gray-600 mt-2">* 첨부 데이터(KRX 2,893종목 시가총액 합산) 기반 실측치</p>
            )}
          </div>
        )}

        {/* Pattern Summary */}
        <div className="bg-gray-900 rounded-xl p-5 mb-6">
          <h2 className="text-sm font-semibold text-gray-300 mb-4">전쟁별 코스피 반응 패턴 유형화</h2>
          <div className="space-y-4">
            <div className="border-l-4 border-green-500 pl-3">
              <p className="text-sm font-semibold text-green-400">Type A: 단기 충격 → 빠른 회복 (V자)</p>
              <p className="text-xs text-gray-400 mt-1">
                해당: 이라크전(2003), 이스라엘-하마스(2023) — 한국 경제에 대한 직접적 공급망 영향이 제한적일 때.
                하락폭 -5~6%, 회복기간 2~4주.
              </p>
            </div>
            <div className="border-l-4 border-yellow-500 pl-3">
              <p className="text-sm font-semibold text-yellow-400">Type B: 급락 후 반등, 그러나 복합 악재로 장기 하락 (L자/U자)</p>
              <p className="text-xs text-gray-400 mt-1">
                해당: 걸프전(1990), 러시아-우크라이나(2022) — 에너지 가격 급등 + 글로벌 긴축이 겹칠 때.
                전쟁 자체 충격은 수일 내 회복되나, 후속 인플레이션/금리 효과로 수개월~수년 하락.
              </p>
            </div>
            <div className="border-l-4 border-red-500 pl-3">
              <p className="text-sm font-semibold text-red-400">Type C: 대규모 급락 → 회복 진행 중 (현재)</p>
              <p className="text-xs text-gray-400 mt-1">
                해당: 미국-이란 전쟁(2026) — 호르무즈 해협 봉쇄 위협, 원/달러 1,517원, 외국인 30조 이탈.
                하락폭 -18.4%로 역대급. 4/10 기준 -6.3%까지 회복 중. 종전 협상 결과에 따라 Type A 또는 B로 분기 가능.
              </p>
            </div>
          </div>
        </div>

        {/* Key Factors */}
        <div className="bg-gray-900 rounded-xl p-5 mb-4">
          <h2 className="text-sm font-semibold text-gray-300 mb-3">코스피 회복 속도를 결정하는 핵심 변수</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { factor: "에너지 공급망", desc: "한국은 에너지 수입 의존도 93%. 호르무즈 해협 등 주요 수송로 차단 시 영향 극대화.", icon: "⛽" },
              { factor: "환율(원/달러)", desc: "전쟁 시 안전자산 선호로 원화 약세 → 외국인 매도 가속 → 추가 하락 악순환.", icon: "💱" },
              { factor: "글로벌 통화정책", desc: "2022년처럼 전쟁 + 긴축 동시 진행 시 회복 기간이 수개월로 확대.", icon: "🏦" },
              { factor: "전쟁 지속 기간", desc: "단기 종결 시(이라크전) 빠른 회복. 장기화 시(우크라이나) 불확실성 누적.", icon: "⏱️" },
            ].map((item, i) => (
              <div key={i} className="bg-gray-800 rounded-lg p-3">
                <p className="text-sm font-semibold text-white">{item.icon} {item.factor}</p>
                <p className="text-xs text-gray-400 mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="text-xs text-gray-600 text-center">
          데이터 출처: 2020~2026 실측치는 KRX 2,893종목 시가총액 합산 기준 | 과거 데이터는 한국경제신문, 서울경제, 파이낸셜뉴스 등 보도 종합
          <br />본 분석은 투자 조언이 아니며, 과거 패턴이 미래 수익을 보장하지 않습니다.
        </p>
      </div>
    </div>
  );
}
