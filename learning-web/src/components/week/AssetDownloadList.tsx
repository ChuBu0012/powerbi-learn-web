import { Download, FileSpreadsheet, FileText } from 'lucide-react';
import type { CourseAsset } from '../../types/course';
import { formatBytes } from '../../lib/storage';

interface AssetDownloadListProps {
  assets: CourseAsset[];
}

export function AssetDownloadList({ assets }: AssetDownloadListProps) {
  if (assets.length === 0) {
    return (
      <p className="text-sm" style={{ color: 'var(--apple-muted)' }}>
        ไม่มีไฟล์ดาวน์โหลดในสัปดาห์นี้
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
      {assets.map((asset) => {
        const isData = ['XLSX', 'CSV', 'JSON', 'PBIX'].includes(asset.ext);
        return (
          <a
            key={asset.id}
            href={asset.url}
            download={asset.name}
            className="apple-subcard flex items-center justify-between gap-3 px-3.5 py-3 transition-colors hover:opacity-90"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              {isData ? (
                <FileSpreadsheet className="h-4 w-4 shrink-0" style={{ color: 'var(--apple-primary)' }} />
              ) : (
                <FileText className="h-4 w-4 shrink-0" style={{ color: 'var(--apple-decor)' }} />
              )}
              <div className="min-w-0">
                <div className="truncate text-sm font-medium" style={{ color: 'var(--apple-ink)' }}>
                  {asset.name}
                </div>
                <div className="text-xs tnum" style={{ color: 'var(--apple-muted)' }}>
                  {asset.ext} · {formatBytes(asset.sizeBytes)}
                </div>
              </div>
            </div>
            <Download className="h-4 w-4 shrink-0" style={{ color: 'var(--apple-accent)' }} />
          </a>
        );
      })}
    </div>
  );
}
