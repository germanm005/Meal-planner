import { Card } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { X, Clock, Flame } from "lucide-react";
import { Meal } from "@/app/components/WeeklyPlanner";

interface MealCardProps {
  meal: Meal;
  onDelete: () => void;
}

export function MealCard({ meal, onDelete }: MealCardProps) {
  return (
    <Card className="overflow-hidden group relative hover:shadow-md transition-shadow">
      <Button
        variant="destructive"
        size="icon"
        className="absolute top-2 right-2 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity z-10"
        onClick={onDelete}
      >
        <X className="h-3 w-3" />
      </Button>

      {meal.image && (
        <div className="w-full h-24 overflow-hidden">
          <img
            src={meal.image}
            alt={meal.name}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="p-3 space-y-2">
        <h4 className="text-sm font-medium leading-tight">{meal.name}</h4>
        <div className="flex items-center gap-3 text-xs text-gray-500">
          {meal.time && (
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              <span>{meal.time}</span>
            </div>
          )}
          {meal.calories && (
            <div className="flex items-center gap-1">
              <Flame className="h-3 w-3" />
              <span>{meal.calories} ккал</span>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}