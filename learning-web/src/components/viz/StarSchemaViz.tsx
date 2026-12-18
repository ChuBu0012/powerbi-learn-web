import { useState } from 'react';
import { useProgress } from '../../hooks/useProgress';

export function StarSchemaViz() {
  const [linked, setLinked] = useState(true);
  const { progress } = useProgress();
  const dark = progress.theme === 'dark';

  const blue = dark ? '#007BF7' : '#0071E3';
  const muted = dark ? '#9BA0A6' : '#6E6E73';
  const ink = dark ? '#F5F9FE' : '#000000';
  const boxFill = dark ? '#242930' : '#FFFFFF';
  const border = dark ? '#30353B' : '#D2D2D7';
  const warn = dark ? '#FF9F0A' : '#B64400';

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-semibold tracking-tight" style={{ color: 'var(--apple-decor)' }}>
            INTERACTIVE DIAGRAM · STAR SCHEMA
          </span>
          <h4 className="text-base font-semibold">Filter Propagation (1:*)</h4>
        </div>
        <button
          type="button"
          onClick={() => setLinked((v) => !v)}
          className="apple-btn-outline px-3.5 py-1.5 text-xs font-medium cursor-pointer"
        >
          {linked ? 'DimProduct: Connected (1:*)' : 'DimProduct: Disconnected'}
        </button>
      </div>

      <svg className="block w-full h-auto" viewBox="0 0 560 192" role="img" aria-label="Star Schema Filter Propagation Diagram">
        <defs>
          <marker id="arr-blue" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L0,6 L7,3 z" fill={blue} />
          </marker>
          <marker id="arr-gray" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L0,6 L7,3 z" fill={muted} />
          </marker>
        </defs>

        <line x1="150" y1="48" x2="225" y2="88" stroke={blue} strokeWidth="2" markerEnd="url(#arr-blue)" />
        <text x="176" y="58" fontSize="11" fill={blue} fontWeight="600">1 : *</text>

        <line
          x1="150"
          y1="146"
          x2="225"
          y2="112"
          stroke={linked ? blue : muted}
          strokeWidth="2"
          strokeDasharray={linked ? undefined : '5,4'}
          markerEnd={linked ? 'url(#arr-blue)' : 'url(#arr-gray)'}
        />
        <text x="168" y="142" fontSize="11" fill={linked ? blue : muted} fontWeight="600">
          {linked ? '1 : *' : 'No Link'}
        </text>

        <line x1="365" y1="98" x2="414" y2="98" stroke={muted} strokeWidth="1.5" markerEnd="url(#arr-gray)" />

        <g>
          <rect x="20" y="20" width="130" height="54" rx="11" fill={boxFill} stroke={blue} strokeWidth="1.5" />
          <text x="32" y="42" fontSize="12" fontWeight="600" fill={ink}>DimDate</text>
          <text x="32" y="60" fontSize="11" fill={muted}>DateKey, YearMonth</text>
        </g>

        <g className="cursor-pointer" onClick={() => setLinked((v) => !v)}>
          <rect x="20" y="118" width="130" height="54" rx="11" fill={boxFill} stroke={linked ? blue : warn} strokeWidth="1.5" />
          <text x="32" y="140" fontSize="12" fontWeight="600" fill={ink}>DimProduct</text>
          <text x="32" y="158" fontSize="11" fill={linked ? muted : warn}>
            {linked ? 'Click to disconnect' : 'Disconnected (Click)'}
          </text>
        </g>

        <g>
          <rect x="230" y="66" width="135" height="66" rx="11" fill={boxFill} stroke={ink} strokeWidth="1.5" />
          <text x="244" y="88" fontSize="12" fontWeight="600" fill={ink}>FactSales</text>
          <text x="244" y="106" fontSize="11" fill={muted}>DateKey, ProductKey</text>
          <text x="244" y="121" fontSize="11" fill={blue}>SalesAmount</text>
        </g>

        <g>
          <rect x="420" y="52" width="125" height="92" rx="11" fill={boxFill} stroke={border} strokeWidth="1" />
          <text x="432" y="72" fontSize="11" fontWeight="600" fill={ink}>Matrix Output</text>
          <text x="432" y="94" fontSize="11" fill={muted}>Laptop: {linked ? '180,000' : '300,000*'}</text>
          <text x="432" y="112" fontSize="11" fill={muted}>Mouse:  {linked ? '120,000' : '300,000*'}</text>
          <text x="432" y="132" fontSize="10" fontWeight="600" fill={linked ? blue : warn}>
            {linked ? 'Filtered by Product' : 'Repeated Grand Total'}
          </text>
        </g>
      </svg>

      <p className="mt-2 text-xs" style={{ color: 'var(--apple-muted)' }}>
        คลิกที่กล่อง <code>DimProduct</code> เพื่อจำลองกรณีที่ยังไม่เชื่อม Relationship (เช่น โจทย์ Week 14 ข้อ 4)
      </p>
    </div>
  );
}
