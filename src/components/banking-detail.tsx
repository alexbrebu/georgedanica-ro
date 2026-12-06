"use client";

export function BankingDetail({
  label,
  value,
  copyable = false,
}: {
  label: string;
  value: string;
  copyable?: boolean;
}) {
  return (
    <div className="flex items-center justify-between border-b border-gray-800 pb-4">
      <span className="text-sm font-medium uppercase tracking-wider text-gray-400">
        {label}
      </span>
      <div className="flex items-center gap-3">
        <span className="font-mono text-white">{value}</span>
        {copyable && (
          <button
            onClick={() => {
              navigator.clipboard.writeText(value);
              alert("Copied to clipboard!");
            }}
            className="rounded p-2 text-gray-400 transition-colors hover:bg-space-800 hover:text-white"
            aria-label="Copy to clipboard"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
