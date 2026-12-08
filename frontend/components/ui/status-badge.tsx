type BadgeTone = "success" | "warning" | "danger" | "neutral" | "info";

interface StatusBadgeProps {
  children: string;
  tone?: BadgeTone;
}

const tones: Record<BadgeTone, string> = {
  success: "bg-green-50 text-green-700 ring-green-600/10",
  warning: "bg-orange-50 text-orange-700 ring-orange-600/10",
  danger: "bg-red-50 text-red-700 ring-red-600/10",
  neutral: "bg-slate-100 text-slate-600 ring-slate-500/10",
  info: "bg-blue-50 text-blue-700 ring-blue-600/10",
};

export default function StatusBadge({
  children,
  tone = "neutral",
}: StatusBadgeProps) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${tones[tone]}`}>
      {children}
    </span>
  );
}
