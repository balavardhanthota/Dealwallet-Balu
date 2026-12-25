'use client';

import { useMemo } from 'react';
import qrcode from 'qrcode-generator';

interface QrCodeBoxProps {
  url: string;
  label?: string;
}

export function QrCodeBox({ url, label = 'Scan to open on phone' }: QrCodeBoxProps) {
  const cells = useMemo(() => {
    const qr = qrcode(0, 'M');
    qr.addData(url);
    qr.make();
    const count = qr.getModuleCount();
    const matrix: boolean[][] = [];
    for (let r = 0; r < count; r++) {
      const row: boolean[] = [];
      for (let c = 0; c < count; c++) {
        row.push(qr.isDark(r, c));
      }
      matrix.push(row);
    }
    return { count, matrix };
  }, [url]);

  return (
    <div
      className="gloss-surface"
      style={{
        padding: '14px',
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '8px',
        background: '#ffffff',
        color: '#09162e',
      }}
    >
      <svg
        width={120}
        height={120}
        viewBox={`0 0 ${cells.count} ${cells.count}`}
        role="img"
        aria-label={label}
        shapeRendering="crispEdges"
      >
        <rect width={cells.count} height={cells.count} fill="#ffffff" />
        {cells.matrix.map((row, r) =>
          row.map((dark, c) =>
            dark ? <rect key={`${r}-${c}`} x={c} y={r} width={1} height={1} fill="#09162e" /> : null
          )
        )}
      </svg>
      <span style={{ fontSize: '0.78rem', fontWeight: 700, textAlign: 'center' }}>{label}</span>
    </div>
  );
}
