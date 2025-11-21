type DayGridProps = {
  dailyMeals: number[]; // length 31
};

export default function DayGrid({ dailyMeals }: DayGridProps) {
  return (
    <div className="grid grid-cols-7 gap-2 border p-2 rounded">
      {dailyMeals.map((meal, idx) => (
        <div key={idx} className="p-2 border rounded text-center">
          <p>Day {idx + 1}</p>
          <p>{meal}</p>
        </div>
      ))}
    </div>
  );
}
