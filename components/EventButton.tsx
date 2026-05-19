"use client";

type Props = {
  label: string;
  onFire: () => void;
  variant?: "primary" | "secondary";
};

export function EventButton({ label, onFire, variant = "secondary" }: Props) {
  const styles =
    variant === "primary"
      ? "bg-blue-600 text-white hover:bg-blue-700"
      : "bg-white text-slate-900 border border-slate-300 hover:border-slate-400";
  return (
    <button
      onClick={onFire}
      className={`px-4 py-2 rounded-md font-medium text-sm transition ${styles}`}
    >
      {label}
    </button>
  );
}
