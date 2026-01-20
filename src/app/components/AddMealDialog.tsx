import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/app/components/ui/dialog";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { Meal } from "@/app/components/WeeklyPlanner";

interface AddMealDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (meal: Omit<Meal, "id">) => void;
  day: string;
  mealType: "breakfast" | "lunch" | "dinner";
}

const MEAL_TYPE_NAMES = {
  breakfast: "Завтрак",
  lunch: "Обед",
  dinner: "Ужин",
} as const;

export function AddMealDialog({ open, onOpenChange, onSave, day, mealType }: AddMealDialogProps) {
  const [name, setName] = useState("");
  const [time, setTime] = useState("");
  const [calories, setCalories] = useState("");
  const [image, setImage] = useState("");

  const handleSave = () => {
    if (!name || !time) return;

    onSave({
      name,
      type: mealType,
      time,
      calories: calories ? parseInt(calories) : undefined,
      image: image || undefined,
    });

    // Reset form
    setName("");
    setTime("");
    setCalories("");
    setImage("");
  };

  const handleCancel = () => {
    setName("");
    setTime("");
    setCalories("");
    setImage("");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>
            Добавить {MEAL_TYPE_NAMES[mealType]} - {day}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="meal-name">Название блюда *</Label>
            <Input
              id="meal-name"
              placeholder="Например, Салат с курицей"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="meal-time">Время *</Label>
            <Input
              id="meal-time"
              placeholder="Например, 12:00"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="meal-calories">Калории (необязательно)</Label>
            <Input
              id="meal-calories"
              type="number"
              placeholder="Например, 450"
              value={calories}
              onChange={(e) => setCalories(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="meal-image">URL изображения (необязательно)</Label>
            <Input
              id="meal-image"
              placeholder="https://example.com/image.jpg"
              value={image}
              onChange={(e) => setImage(e.target.value)}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={handleCancel}>
            Отмена
          </Button>
          <Button onClick={handleSave} disabled={!name || !time}>
            Добавить
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}