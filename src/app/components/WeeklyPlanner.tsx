import { useState } from "react";
import { Card } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Plus, ChevronLeft, ChevronRight } from "lucide-react";
import { MealCard } from "@/app/components/MealCard";
import { AddMealDialog } from "@/app/components/AddMealDialog";

export interface Meal {
  id: string;
  name: string;
  type: "breakfast" | "lunch" | "dinner";
  time: string;
  calories?: number;
  image?: string;
}

export interface DayMeals {
  [key: string]: Meal[];
}

const DAYS = ["Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота", "Воскресенье"];
const MEAL_TYPES = ["breakfast", "lunch", "dinner"] as const;

const MEAL_TYPE_NAMES = {
  breakfast: "Завтрак",
  lunch: "Обед",
  dinner: "Ужин",
} as const;

export function WeeklyPlanner() {
  const [currentWeekStart, setCurrentWeekStart] = useState(new Date());
  const [meals, setMeals] = useState<DayMeals>({
    Понедельник: [
      {
        id: "1",
        name: "Тосты с авокадо и яйцами",
        type: "breakfast",
        time: "8:00",
        calories: 420,
        image: "https://images.unsplash.com/photo-1620649214867-d0f1661f0d64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGh5JTIwYnJlYWtmYXN0JTIwbWVhbHxlbnwxfHx8fDE3Njg2ODc5MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      },
    ],
    Среда: [
      {
        id: "2",
        name: "Салат с курицей гриль",
        type: "lunch",
        time: "12:30",
        calories: 380,
        image: "https://images.unsplash.com/photo-1518027424558-4cf9fafe6150?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHNhbGFkJTIwbHVuY2h8ZW58MXx8fHwxNzY4NjUxNTkxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      },
    ],
    Пятница: [
      {
        id: "3",
        name: "Паста Примавера",
        type: "dinner",
        time: "19:00",
        calories: 520,
        image: "https://images.unsplash.com/photo-1695742434600-e0f59629d2bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaW5uZXIlMjBwYXN0YSUyMGRpc2h8ZW58MXx8fHwxNzY4Njg3OTMzfDA&ixlib=rb-4.1.0&q=80&w=1080",
      },
    ],
  });
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedDay, setSelectedDay] = useState<string>("");
  const [selectedMealType, setSelectedMealType] = useState<"breakfast" | "lunch" | "dinner">("breakfast");

  const handleAddMeal = (day: string, mealType: "breakfast" | "lunch" | "dinner") => {
    setSelectedDay(day);
    setSelectedMealType(mealType);
    setDialogOpen(true);
  };

  const handleSaveMeal = (meal: Omit<Meal, "id">) => {
    const newMeal: Meal = {
      ...meal,
      id: Date.now().toString(),
    };

    setMeals((prev) => ({
      ...prev,
      [selectedDay]: [...(prev[selectedDay] || []), newMeal],
    }));
    setDialogOpen(false);
  };

  const handleDeleteMeal = (day: string, mealId: string) => {
    setMeals((prev) => ({
      ...prev,
      [day]: prev[day].filter((meal) => meal.id !== mealId),
    }));
  };

  const getMealsForDayAndType = (day: string, type: string) => {
    return meals[day]?.filter((meal) => meal.type === type) || [];
  };

  const previousWeek = () => {
    const newDate = new Date(currentWeekStart);
    newDate.setDate(newDate.getDate() - 7);
    setCurrentWeekStart(newDate);
  };

  const nextWeek = () => {
    const newDate = new Date(currentWeekStart);
    newDate.setDate(newDate.getDate() + 7);
    setCurrentWeekStart(newDate);
  };

  const getWeekDateRange = () => {
    const end = new Date(currentWeekStart);
    end.setDate(end.getDate() + 6);
    const options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
    const endOptions: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric', year: 'numeric' };
    return `${currentWeekStart.toLocaleDateString("ru-RU", options)} - ${end.toLocaleDateString("ru-RU", endOptions)}`;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Недельный План Питания</h2>
          <p className="text-sm text-gray-500 mt-1">{getWeekDateRange()}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="icon" onClick={previousWeek}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={nextWeek}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-7 gap-4">
        {DAYS.map((day) => (
          <Card key={day} className="p-4">
            <div className="space-y-4">
              <h3 className="font-semibold text-center pb-2 border-b">{day}</h3>

              {MEAL_TYPES.map((mealType) => (
                <div key={mealType} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-gray-500 uppercase">
                      {MEAL_TYPE_NAMES[mealType]}
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6"
                      onClick={() => handleAddMeal(day, mealType)}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="space-y-2">
                    {getMealsForDayAndType(day, mealType).length > 0 ? (
                      getMealsForDayAndType(day, mealType).map((meal) => (
                        <MealCard
                          key={meal.id}
                          meal={meal}
                          onDelete={() => handleDeleteMeal(day, meal.id)}
                        />
                      ))
                    ) : (
                      <div className="text-xs text-gray-400 text-center py-2 border border-dashed rounded">
                        Блюдо не запланировано
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>

      <AddMealDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onSave={handleSaveMeal}
        day={selectedDay}
        mealType={selectedMealType}
      />
    </div>
  );
}