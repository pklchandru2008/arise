interface Props {
  value: number; // 0-100
  label?: string;
}

export default function ProgressBar({ value, label }: Props) {
  const safe = Math.max(0, Math.min(100, value));
  return (
    <div className="progress-wrap" role="progressbar" aria-valuenow={safe} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${safe}%` }} />
      </div>
      <span className="progress-text">{safe}%</span>
    </div>
  );
}
