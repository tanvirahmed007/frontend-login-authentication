"use client";
import { useState } from "react";

type MealInputRowProps = {
  userId: string;
  initialMeal?: number;
  initialDeposit?: number;
  onSave: (meal: number, deposit: number) => void;
};

export default function MealInputRow({ userId, initialMeal = 0, initialDeposit = 0, onSave }: MealInputRowProps) {
  const [meal, setMeal] = useState(initialMeal);
  const [deposit, setDeposit] = useState(initialDeposit);

  return (
    <div className="flex gap-2 items-center border p-2 rounded">
      <p className="w-24">{userId}</p>
      <input
        type="number"
        value={meal}
        onChange={(e) => setMeal(parseFloat(e.target.value))}
        className="border p-1 w-20 rounded"
        placeholder="Meal"
      />
      <input
        type="number"
        value={deposit}
        onChange={(e) => setDeposit(parseFloat(e.target.value))}
        className="border p-1 w-24 rounded"
        placeholder="Deposit"
      />
      <button
        className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
        onClick={() => onSave(meal, deposit)}
      >
        Save
      </button>
    </div>
  );
}
