import { Card } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Badge } from "@/app/components/ui/badge";
import { Clock, ChefHat, Users } from "lucide-react";
import { Recipe } from "@/app/components/RecipeLibrary";

interface RecipeCardProps {
  recipe: Recipe;
  onViewDetails: () => void;
}

const DIFFICULTY_NAMES = {
  "Easy": "Легко",
  "Medium": "Средне",
  "Hard": "Сложно",
} as const;

export function RecipeCard({ recipe, onViewDetails }: RecipeCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group">
      <div className="relative h-48 overflow-hidden">
        <img
          src={recipe.image}
          alt={recipe.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <Badge className="absolute top-3 right-3" variant="secondary">
          {DIFFICULTY_NAMES[recipe.difficulty]}
        </Badge>
      </div>

      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-semibold text-lg leading-tight mb-1">{recipe.name}</h3>
          <p className="text-sm text-gray-500 line-clamp-2">{recipe.description}</p>
        </div>

        <div className="flex items-center gap-4 text-xs text-gray-500">
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span>{recipe.prepTime}</span>
          </div>
          <div className="flex items-center gap-1">
            <ChefHat className="h-3 w-3" />
            <span>{recipe.cookTime}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="h-3 w-3" />
            <span>{recipe.servings}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1">
          {recipe.category.slice(0, 3).map((cat) => (
            <Badge key={cat} variant="outline" className="text-xs">
              {cat}
            </Badge>
          ))}
        </div>

        <Button onClick={onViewDetails} className="w-full">
          Посмотреть Рецепт
        </Button>
      </div>
    </Card>
  );
}