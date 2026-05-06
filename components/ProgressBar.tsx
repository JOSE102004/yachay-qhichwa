interface ProgressBarProps {
  progress: number; // 0 to 100
  label?: string;
  showValue?: boolean;
}

export default function ProgressBar({ progress, label, showValue }: ProgressBarProps) {
  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-2">
        {label && <span className="text-sm font-bold font-outfit">{label}</span>}
        {showValue && <span className="text-xs font-bold text-primary">{progress}%</span>}
      </div>
      <div className="w-full h-4 bg-border dark:bg-zinc-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-primary rounded-full transition-all duration-500 ease-out relative"
          style={{ width: `${progress}%` }}
        >
          <div className="absolute top-1 left-2 right-2 h-1 bg-white/20 rounded-full" />
        </div>
      </div>
    </div>
  );
}
