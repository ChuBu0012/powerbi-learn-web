import { useState } from 'react';
import { useProgress } from '../../hooks/useProgress';

const MONTHLY = [
  { m: 'Jan', val: 100, ytd: 100, ly: 90, yoy: '+11.1%' },
  { m: 'Feb', val: 120, ytd: 220, ly: 100, yoy: '+20.0%' },
  { m: 'Mar', val: 80, ytd: 300, ly: 85, yoy: '-5.9%' },
];

export function DaxComboChartViz() {
  const [selected, setSelected] = useState<string | null>(null);
  const { progress } = useProgress();
  const dark = progress.theme === 'dark';

  const blue = dark ? '#007BF7' : '#0071E3';
  const ink = dark ? '#F5F9FE' : '#000000';
  const muted = dark ? '#9BA0A6' : '#6E6E73';
  const border = dark ? '#30353B' : '#D2D2D7';

  const max = 320;
  const toY = (v: number) => 130 - (v / max) * 105;
  const ytdPts = MONTHLY.map((d, i) => `${75 + i * 115},${toY(d.ytd)}`).join(' ');

  return (
    <div>
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-semibold tracking-tight" style={{ color: 'var(--apple-decor)' }}>
            DAX TIME INTELLIGENCE · WEEK 15–16
          </span>
          <h4 className="text-base font-semibold">Monthly Sales + 01TotalYTD + 02Sales LY</h4>
        </div>
        <span className="text-xs" style={{ color: 'var(--apple-muted)' }}>
          คลิกแท่งเดือนเพื่อดู Filter Context
        </span>
      </div>

      <svg className="block w-full h-auto" viewBox="0 0 380 155" role="img" aria-label="Monthly Sales and YTD Combo Chart">
        <line x1="36" y1="130" x2="360" y2="130" stroke={border} strokeWidth="1" />
        {MONTHLY.map((d, i) => {
          const x = 56 + i * 115;
          const y = toY(d.val);
          const isSel = selected === d.m;
          const opacity = selected && !isSel ? 0.35 : 1;
          return (
            <g
              key={d.m}
              className="cursor-pointer transition-opacity"
              opacity={opacity}
              onClick={() => setSelected((prev) => (prev === d.m ? null : d.m))}
            >
              <rect x={x} y={y} width="38" height={130 - y} rx="6" fill={isSel ? '#2997FF' : blue} />
              <rect x={x - 16} y={toY(d.ly)} width="14" height={130 - toY(d.ly)} rx="4" fill={muted} opacity="0.55" />
              <text x={x + 19} y="146" textAnchor="middle" fontSize="11" fill={muted}>{d.m}</text>
              <text x={x + 19} y={y - 5} textAnchor="middle" fontSize="10" fill={ink} fontWeight="600">{d.val}k</text>
            </g>
          );
        })}
        <polyline fill="none" stroke={ink} strokeWidth="2" points={ytdPts} />
        {MONTHLY.map((d, i) => (
          <circle key={d.m} cx={75 + i * 115} cy={toY(d.ytd)} r="4" fill={ink} />
        ))}
      </svg>

      <div className="mt-2 flex flex-wrap gap-4 text-xs" style={{ color: 'var(--apple-muted)' }}>
        <span><span style={{ color: blue }}>■</span> TotalSale</span>
        <span>● 01TotalYTD</span>
        <span>■ 02Sales LY</span>
      </div>

      <div className="mt-3 overflow-x-auto rounded-[11px] border" style={{ borderColor: 'var(--apple-border)' }}>
        <table className="w-full border-collapse text-left text-xs tnum">
          <thead>
            <tr style={{ backgroundColor: 'var(--apple-surface-raised)' }}>
              <th className="px-3 py-2 font-semibold">Month</th>
              <th className="px-3 py-2 font-semibold">TotalSale</th>
              <th className="px-3 py-2 font-semibold">01TotalYTD</th>
              <th className="px-3 py-2 font-semibold">02Sales LY</th>
              <th className="px-3 py-2 font-semibold">YoY %</th>
            </tr>
          </thead>
          <tbody>
            {MONTHLY.map((d) => {
              const isSel = selected === d.m;
              return (
                <tr
                  key={d.m}
                  className="border-t"
                  style={{
                    borderColor: 'var(--apple-border)',
                    backgroundColor: isSel
                      ? 'color-mix(in srgb, var(--apple-primary) 12%, transparent)'
                      : 'var(--apple-bg)',
                    fontWeight: isSel ? 600 : 400,
                  }}
                >
                  <td className="px-3 py-2">2024-{d.m}</td>
                  <td className="px-3 py-2">{d.val},000</td>
                  <td className="px-3 py-2">{d.ytd},000</td>
                  <td className="px-3 py-2">{d.ly},000</td>
                  <td className="px-3 py-2" style={{ color: d.yoy.startsWith('+') ? blue : 'var(--apple-decor)' }}>
                    {d.yoy}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
