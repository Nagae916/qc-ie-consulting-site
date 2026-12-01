'use client';
import React, { useMemo, useState } from 'react';

type Props = {
  defaultMTBF?: number; minMTBF?: number; maxMTBF?: number;
  defaultMTTR?: number; minMTTR?: number; maxMTTR?: number;
  fixedMTBF?: boolean;
  showTargets?: boolean;
  targetAvailability?: number;
};

export default function AvailabilitySimulator({
  defaultMTBF = 500, minMTBF = 10,  maxMTBF = 1000,
  defaultMTTR = 10,  minMTTR = 1,   maxMTTR = 100,
  targetAvailability = 99, fixedMTBF = false, showTargets = true,
}: Props) {
  const [mtbfMin, mtbfMax] = useMemo(
    () => [Math.min(minMTBF, maxMTBF), Math.max(minMTBF, maxMTBF)],
    [minMTBF, maxMTBF]
  );
  const [mttrMin, mttrMax] = useMemo(
    () => [Math.min(minMTTR, maxMTTR), Math.max(minMTTR, maxMTTR)],
    [minMTTR, maxMTTR]
  );

  const toFinite = (v: unknown, fb = 0) => Number.isFinite(Number(v)) ? Number(v) : fb;
  const clampRound = (v: number, lo: number, hi: number) =>
    Math.max(lo, Math.min(hi, Math.round(v)));

  const [mtbf, setMTBF] = useState<number>(
    clampRound(toFinite(defaultMTBF, mtbfMin), mtbfMin, mtbfMax)
  );
  const [mttr, setMTTR] = useState<number>(
    clampRound(toFinite(defaultMTTR, mttrMin), mttrMin, mttrMax)
  );

  const onChangeMTBF = (raw: string) => setMTBF(clampRound(toFinite(raw, mtbf), mtbfMin, mtbfMax));
  const onChangeMTTR = (raw: string) => setMTTR(clampRound(toFinite(raw, mttr), mttrMin, mttrMax));

  const availability = useMemo(() => {
    const denom = mtbf + mttr;
    const a = denom <= 0 ? 0 : (mtbf / denom) * 100;
    const safe = Number.isFinite(a) ? a : 0;
    return Math.max(0, Math.min(100, safe));
  }, [mtbf, mttr]);

  const downtimePerMonth = useMemo(() => (1 - availability / 100) * 24 * 30, [availability]);
  const requiredMttrForTarget = useMemo(() => {
    const target = Math.max(0.0001, Math.min(99.9999, targetAvailability)) / 100;
    return mtbf * (1 - target) / target;
  }, [mtbf, targetAvailability]);
  const targetMet = availability >= targetAvailability;

  const card: React.CSSProperties  = { background: '#fff', border: '1px solid #e5e7eb', borderRadius: 8, padding: 16, boxShadow: '0 2px 8px rgba(0,0,0,.04)' };
  const label: React.CSSProperties = { fontWeight: 600, marginBottom: 6 };
  const input: React.CSSProperties = { width: 88, padding: 6, textAlign: 'center', border: '1px solid #cbd5e1', borderRadius: 8 };
  const barBg: React.CSSProperties = { width: '100%', background: '#e5e7eb', borderRadius: 9999, height: 24 };
  const bar: React.CSSProperties   = { height: 24, width: `${availability.toFixed(2)}%`, borderRadius: 9999, backgroundImage: 'linear-gradient(90deg,#2dd4bf,#3b82f6)' };
  const metric: React.CSSProperties = { border: '1px solid #e5e7eb', borderRadius: 8, padding: 12, background: '#f8fafc' };

  return (
    <div style={card}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 16, marginBottom: 16 }}>
        <div>
          <div style={label}>MTBF（平均故障間隔 / 時間）</div>
          {fixedMTBF ? <p>{mtbf} 時間（固定）</p> : <>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <input
              aria-label="MTBF range"
              type="range"
              min={mtbfMin} max={mtbfMax} value={mtbf}
              onChange={e => onChangeMTBF(e.target.value)}
              style={{ flex: 1, minWidth: 0 }}
            />
            <input
              aria-label="MTBF number"
              type="number"
              min={mtbfMin} max={mtbfMax} value={mtbf}
              onChange={e => onChangeMTBF(e.target.value)}
              style={input}
            />
            <span>時間</span>
          </div>
          <div style={{ color: '#64748b', fontSize: 12, marginTop: 6 }}>
            範囲: {mtbfMin}–{mtbfMax} 時間
          </div></>}
        </div>

        <div>
          <div style={label}>MTTR（平均修復時間 / 時間）</div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <input
              aria-label="MTTR range"
              type="range"
              min={mttrMin} max={mttrMax} value={mttr}
              onChange={e => onChangeMTTR(e.target.value)}
              style={{ flex: 1, minWidth: 0 }}
            />
            <input
              aria-label="MTTR number"
              type="number"
              min={mttrMin} max={mttrMax} value={mttr}
              onChange={e => onChangeMTTR(e.target.value)}
              style={input}
            />
            <span>時間</span>
          </div>
          <div style={{ color: '#64748b', fontSize: 12, marginTop: 6 }}>
            範囲: {mttrMin}–{mttrMax} 時間
          </div>
        </div>
      </div>

      <div>
        <h4 style={{ textAlign: 'center', fontWeight: 700, margin: '0 0 8px' }}>
          計算結果：アベイラビリティ（稼働率）
        </h4>
        <p style={{ textAlign: 'center', fontSize: 28, fontWeight: 800, color: '#A98D74', margin: '8px 0' }}>
          {availability.toFixed(2)} %
        </p>
        <div style={barBg}>
          <div style={bar} />
        </div>
        <p style={{ textAlign: 'center', color: '#64748b', marginTop: 12, fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace' }}>
          計算式: MTBF / (MTBF + MTTR)
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))', gap: 12, marginTop: 16 }}>
        <div style={metric}>
          <div style={{ color: '#64748b', fontSize: 12 }}>月あたり停止時間の目安</div>
          <div style={{ fontWeight: 800, fontSize: 22 }}>{downtimePerMonth.toFixed(1)} 時間</div>
        </div>
        {showTargets && <><div style={metric}>
          <div style={{ color: '#64748b', fontSize: 12 }}>目標 {targetAvailability.toFixed(2)}% に必要なMTTR</div>
          <div style={{ fontWeight: 800, fontSize: 22 }}>{requiredMttrForTarget.toFixed(1)} 時間以下</div>
        </div>
        <div style={{ ...metric, borderColor: targetMet ? '#14b8a6' : '#f59e0b' }}>
          <div style={{ color: '#64748b', fontSize: 12 }}>目標判定</div>
          <div style={{ fontWeight: 800, fontSize: 22, color: targetMet ? '#0f766e' : '#b45309' }}>
            {targetMet ? '達成' : '未達'}
          </div>
        </div></>}
      </div>
    </div>
  );
}
