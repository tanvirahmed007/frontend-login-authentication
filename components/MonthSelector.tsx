"use client";
type MonthSelectorProps = {
  month: string;
  onChange: (month: string) => void;
};

export default function MonthSelector({ month, onChange }: MonthSelectorProps) {
  const months = Array.from({ length: 12 }, (_, i) => `${i + 1}`.padStart(2, "0"));

  return (
    <select
      value={month}
      onChange={(e) => onChange(e.target.value)}
      className="border p-2 rounded"
    >
      {months.map((m) => (
        <option key={m} value={m}>
          {m}
        </option>
      ))}
    </select>
  );
}
