// app/dashboard/page.tsx
"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

// Shadcn components
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

// Mock data - replace with actual API calls
const mockMealData = [
  
  { day: "Saturday", date: "2024-01-06", dinner: 0 },
  { day: "Sunday", date: "2024-01-07", dinner: 0 },
  { day: "Monday", date: "2024-01-01",  dinner: 0 },
  { day: "Tuesday", date: "2024-01-02",  dinner: 0 },
  { day: "Wednesday", date: "2024-01-03",  dinner: 0 },
  { day: "Thursday", date: "2024-01-04",  dinner: 0 },
  { day: "Friday", date: "2024-01-05",  dinner: 0 },
];

const mockFinancialData = {
  depositAmount: 5000,
  totalSpent: 3200,
  remaining: 1800,
  mealRate: 50,
};

export default function DashboardPage() {
  const { user, loading, isAuthenticated } = useAuth();
  const router = useRouter();
  const [mealData, setMealData] = useState(mockMealData);
  const [financialData, setFinancialData] = useState(mockFinancialData);
  const [editing, setEditing] = useState<{ day: string; meal: string } | null>(null);
  const [editValue, setEditValue] = useState("");

  console.log("Auth State:", { user, loading, isAuthenticated });
  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push("/login");
    }
  }, [loading, isAuthenticated, router]);

  // Check if user has role A (admin privileges)
  const canEdit = user?.role === "A";
  console.log("User Role:", user?.role, "Can Edit:", canEdit);
  const handleEditStart = (day: string, meal: string, currentValue: number) => {
    if (!canEdit) return;
    setEditing({ day, meal });
    setEditValue(currentValue.toString());
  };

  const handleEditSave = () => {
    if (!editing) return;

    setMealData(prev =>
      prev.map(item =>
        item.day === editing.day
          ? { ...item, [editing.meal]: parseInt(editValue) || 0 }
          : item
      )
    );
    setEditing(null);
    setEditValue("");
  };

  const handleEditCancel = () => {
    setEditing(null);
    setEditValue("");
  };

  const calculateTotalMeals = () => {
    return mealData.reduce(
      (total, day) => ({
        dinner: total.dinner + day.dinner,
      }),
      { dinner: 0 }
    );
  };

  const totalMeals = calculateTotalMeals();
  const totalMealsCount = totalMeals.dinner;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header Section */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
              <div className="flex items-center space-x-4">
                <Avatar className="h-16 w-16 border-2 border-blue-200">
                  <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.userId}`} />
                  <AvatarFallback className="text-lg bg-blue-100 text-blue-600">
                    {user?.name?.charAt(0).toUpperCase() || "U"}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">{user?.name}</h1>
                  <div className="flex items-center space-x-2 mt-1">
                    <Badge variant={user?.role === "A" ? "default" : "secondary"} className="capitalize">
                      {user?.role === "A" ? "Admin" : "User"}
                    </Badge>
                    <span className="text-sm text-gray-600">ID: {user?.userId}</span>
                  </div>
                </div>
              </div>
              <div className="text-center sm:text-right">
                <div className="text-sm text-gray-600">Today is</div>
                <div className="text-xl font-semibold text-gray-900">
                  {new Date().toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Meals</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{totalMealsCount}</div>
              <div className="text-xs text-gray-600 mt-1">
                 | D: {totalMeals.dinner}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Deposit Amount</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">BDT {financialData.depositAmount}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Spent</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">BDT {financialData.totalSpent}</div>
              <div className="text-xs text-gray-600 mt-1">
                {totalMealsCount} meals × BDT {financialData.mealRate}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Remaining</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">BDT {financialData.remaining}</div>
            </CardContent>
          </Card>
        </div>

        {/* Meal Table */}
        <Card>
          <CardHeader>
            <CardTitle>Daily Meal Record</CardTitle>
            <CardDescription>
              Weekly meal consumption {canEdit && "- Click on meals to edit (Admin)"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Day</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Dinner</TableHead>
                    <TableHead>Daily Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mealData.map((day) => {
                    const dailyTotal = day.dinner;
                    return (
                      <TableRow key={day.day}>
                        <TableCell className="font-medium">{day.day}</TableCell>
                        <TableCell>{day.date}</TableCell>
                        
                        

                        {/* Dinner Cell */}
                        <TableCell>
                          {editing?.day === day.day && editing?.meal === "dinner" ? (
                            <div className="flex space-x-2">
                              <Input
                                type="number"
                                value={editValue}
                                onChange={(e) => setEditValue(e.target.value)}
                                className="w-16"
                                min="0"
                                max="1"
                              />
                              <Button size="sm" onClick={handleEditSave}>✓</Button>
                              <Button size="sm" variant="outline" onClick={handleEditCancel}>✗</Button>
                            </div>
                          ) : (
                            <div
                              onClick={() => handleEditStart(day.day, "dinner", day.dinner)}
                              className={`w-8 h-8 flex items-center justify-center rounded-full cursor-pointer ${
                                canEdit ? "hover:bg-gray-100" : ""
                              } ${day.dinner ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}
                            >
                              {day.dinner ? "✓" : "✗"}
                            </div>
                          )}
                        </TableCell>

                        <TableCell>
                          <Badge variant={dailyTotal === 3 ? "default" : dailyTotal === 0 ? "destructive" : "secondary"}>
                            {dailyTotal}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Financial Actions - Only for Admin */}
        {canEdit && (
          <Card>
            <CardHeader>
              <CardTitle>Financial Management</CardTitle>
              <CardDescription>Update deposit amounts and meal rates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="space-y-3">
                  <label className="text-sm font-medium">Deposit Amount</label>
                  <div className="flex space-x-2">
                    <Input
                      type="number"
                      placeholder="Amount"
                      value={financialData.depositAmount}
                      onChange={(e) => setFinancialData(prev => ({
                        ...prev,
                        depositAmount: parseInt(e.target.value) || 0
                      }))}
                    />
                    <Button>Update</Button>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <label className="text-sm font-medium">Meal Rate</label>
                  <div className="flex space-x-2">
                    <Input
                      type="number"
                      placeholder="Rate"
                      value={financialData.mealRate}
                      onChange={(e) => setFinancialData(prev => ({
                        ...prev,
                        mealRate: parseInt(e.target.value) || 0
                      }))}
                    />
                    <Button>Update</Button>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-medium">Quick Actions</label>
                  <div className="flex space-x-2">
                    <Button variant="outline" className="flex-1">Generate Report</Button>
                    <Button variant="outline" className="flex-1">Reset Week</Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}