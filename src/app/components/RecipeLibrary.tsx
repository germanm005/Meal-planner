import { useState } from "react";
import { RecipeCard } from "@/app/components/RecipeCard";
import { Input } from "@/app/components/ui/input";
import { Button } from "@/app/components/ui/button";
import { Badge } from "@/app/components/ui/badge";
import { Search } from "lucide-react";

export interface Recipe {
  id: string;
  name: string;
  description: string;
  image: string;
  prepTime: string;
  cookTime: string;
  servings: number;
  calories: number;
  difficulty: "Easy" | "Medium" | "Hard";
  category: string[];
  ingredients: string[];
  instructions: string[];
}

const RECIPES: Recipe[] = [
  {
    id: "1",
    name: "Тосты с авокадо и яйцами пашот",
    description: "Классический полезный завтрак с кремовым авокадо и идеально приготовленными яйцами пашот на поджаренном хлебе.",
    image: "https://images.unsplash.com/photo-1620649214867-d0f1661f0d64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGh5JTIwYnJlYWtmYXN0JTIwbWVhbHxlbnwxfHx8fDE3Njg2ODc5MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    prepTime: "10 мин",
    cookTime: "5 мин",
    servings: 2,
    calories: 420,
    difficulty: "Easy",
    category: ["Завтрак", "Вегетарианское", "Быстро"],
    ingredients: [
      "2 ломтика хлеба на закваске",
      "1 спелое авокадо",
      "2 яйца",
      "1 ст.л. белого уксуса",
      "Соль и перец по вкусу",
      "Хлопья красного перца (по желанию)",
      "Свежая зелень для украшения",
    ],
    instructions: [
      "Поджарьте хлеб до золотистого цвета.",
      "Разомните авокадо с солью, перцем и каплей лимонного сока.",
      "Доведите кастрюлю с водой до слабого кипения и добавьте уксус.",
      "Сварите яйца пашот 3-4 минуты, пока белки не затвердеют, а желтки останутся жидкими.",
      "Намажьте размятое авокадо на тосты, сверху положите яйца пашот.",
      "Приправьте солью, перцем и хлопьями красного перца.",
    ],
  },
  {
    id: "2",
    name: "Средиземноморский салат с курицей гриль",
    description: "Свежий и яркий салат с курицей гриль, помидорами черри, огурцом и сыром фета.",
    image: "https://images.unsplash.com/photo-1518027424558-4cf9fafe6150?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHNhbGFkJTIwbHVuY2h8ZW58MXx8fHwxNzY4NjUxNTkxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    prepTime: "15 мин",
    cookTime: "15 мин",
    servings: 4,
    calories: 380,
    difficulty: "Easy",
    category: ["Обед", "Здоровое", "Белок"],
    ingredients: [
      "2 куриные грудки",
      "6 чашек смеси салатных листьев",
      "1 чашка помидоров черри, разрезанных пополам",
      "1 огурец, нарезанный кубиками",
      "1/2 чашки раскрошенного сыра фета",
      "1/4 чашки оливок каламата",
      "3 ст.л. оливкового масла",
      "2 ст.л. лимонного сока",
      "1 ч.л. сушеного орегано",
    ],
    instructions: [
      "Приправьте куриные грудки солью, перцем и орегано.",
      "Жарьте курицу на гриле по 6-7 минут с каждой стороны до готовности.",
      "Дайте курице отдохнуть 5 минут, затем нарежьте.",
      "Смешайте листья салата, помидоры, огурец и оливки в большой миске.",
      "Взбейте оливковое масло, лимонный сок и орегано для заправки.",
      "Выложите нарезанную курицу и фету на салат, полейте заправкой.",
    ],
  },
  {
    id: "3",
    name: "Кремовая паста Примавера",
    description: "Легкая и сливочная паста с сезонными овощами в чесночно-пармезановом соусе.",
    image: "https://images.unsplash.com/photo-1695742434600-e0f59629d2bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaW5uZXIlMjBwYXN0YSUyMGRpc2h8ZW58MXx8fHwxNzY4Njg3OTMzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    prepTime: "10 мин",
    cookTime: "20 мин",
    servings: 4,
    calories: 520,
    difficulty: "Medium",
    category: ["Ужин", "Вегетарианское", "Комфортная еда"],
    ingredients: [
      "450 г пасты пенне",
      "2 чашки соцветий брокколи",
      "1 болгарский перец, нарезанный",
      "1 чашка помидоров черри",
      "3 зубчика чеснока, измельченных",
      "1 чашка жирных сливок",
      "1/2 чашки пармезана",
      "2 ст.л. оливкового масла",
      "Свежий базилик для украшения",
    ],
    instructions: [
      "Приготовьте пасту согласно инструкции на упаковке, слейте воду и оставьте 1 чашку воды от пасты.",
      "В большой сковороде обжарьте чеснок в оливковом масле до аромата.",
      "Добавьте брокколи и болгарский перец, готовьте 5 минут.",
      "Добавьте помидоры черри и готовьте, пока они не начнут лопаться.",
      "Влейте сливки и доведите до кипения.",
      "Добавьте приготовленную пасту и пармезан, перемешайте.",
      "При необходимости добавьте воду от пасты для нужной консистенции.",
      "Украсьте свежим базиликом и подавайте немедленно.",
    ],
  },
  {
    id: "4",
    name: "Курица с овощами, запеченная с травами",
    description: "Курица и разноцветные овощи на одном противне, приправленные свежими травами.",
    image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmlsbGVkJTIwY2hpY2tlbiUyMHZlZ2V0YWJsZXN8ZW58MXx8fHwxNzY4NjU2NDQ2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    prepTime: "15 мин",
    cookTime: "35 мин",
    servings: 4,
    calories: 450,
    difficulty: "Easy",
    category: ["Ужин", "Здоровое", "Один противень"],
    ingredients: [
      "4 куриных бедра",
      "2 чашки молодой моркови",
      "2 чашки брюссельской капусты, разрезанной пополам",
      "1 красная луковица, четвертинками",
      "3 ст.л. оливкового масла",
      "2 ч.л. сушеного тимьяна",
      "2 ч.л. сушеного розмарина",
      "Соль и перец по вкусу",
    ],
    instructions: [
      "Разогрейте духовку до 220°C.",
      "Выложите курицу и овощи на большой противень.",
      "Сбрызните оливковым маслом и приправьте травами, солью и перцем.",
      "Перемешайте овощи для равномерного покрытия.",
      "Запекайте 35-40 минут до готовности курицы.",
      "Дайте отдохнуть 5 минут перед подачей.",
    ],
  },
  {
    id: "5",
    name: "Азиатский овощной стир-фрай",
    description: "Быстрое и полезное жареное блюдо с разноцветными овощами в пикантном соусе.",
    image: "https://images.unsplash.com/photo-1761314025701-34795be5f737?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMHN0aXIlMjBmcnl8ZW58MXx8fHwxNzY4NjU2Mzg0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    prepTime: "15 мин",
    cookTime: "10 мин",
    servings: 4,
    calories: 320,
    difficulty: "Easy",
    category: ["Ужин", "Вегетарианское", "Быстро", "Азиатское"],
    ingredients: [
      "2 чашки соцветий брокколи",
      "1 болгарский перец, нарезанный",
      "1 чашка стручкового горошка",
      "1 морковь, нарезанная соломкой",
      "3 зубчика чеснока, измельченных",
      "1 ст.л. тертого имбиря",
      "3 ст.л. соевого соуса",
      "1 ст.л. кунжутного масла",
      "2 ст.л. растительного масла",
      "Семена кунжута для украшения",
    ],
    instructions: [
      "Разогрейте растительное масло в воке или большой сковороде на сильном огне.",
      "Добавьте чеснок и имбирь, обжаривайте 30 секунд.",
      "Добавьте брокколи и морковь, обжаривайте 3 минуты.",
      "Добавьте болгарский перец и стручковый горошек, готовьте 2 минуты.",
      "Добавьте соевый соус и кунжутное масло, перемешайте.",
      "Готовьте еще минуту, пока овощи не станут хрустящими.",
      "Украсьте семенами кунжута и подавайте с рисом.",
    ],
  },
  {
    id: "6",
    name: "Смузи-боул с ягодами",
    description: "Освежающий смузи-боул со свежими фруктами, гранолой и семенами.",
    image: "https://images.unsplash.com/photo-1610450620997-6921021865da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbW9vdGhpZSUyMGJvd2wlMjBiZXJyaWVzfGVufDF8fHx8MTc2ODYzOTI0NXww&ixlib=rb-4.1.0&q=80&w=1080",
    prepTime: "10 мин",
    cookTime: "0 мин",
    servings: 2,
    calories: 340,
    difficulty: "Easy",
    category: ["Завтрак", "Здоровое", "Быстро"],
    ingredients: [
      "2 замороженных банана",
      "1 чашка замороженных смешанных ягод",
      "1/2 чашки греческого йогурта",
      "1/4 чашки миндального молока",
      "1 ст.л. меда",
      "Топпинги: свежие ягоды, гранола, семена чиа, кокосовые хлопья",
    ],
    instructions: [
      "Добавьте замороженные бананы, ягоды, йогурт, миндальное молоко и мед в блендер.",
      "Взбейте до однородной и густой консистенции.",
      "Разлейте по мискам.",
      "Украсьте свежими ягодами, гранолой, семенами чиа и кокосовыми хлопьями.",
      "Подавайте немедленно.",
    ],
  },
];

const CATEGORIES = ["Все", "Завтрак", "Обед", "Ужин", "Вегетарианское", "Быстро", "Здоровое"];

export function RecipeLibrary() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Все");
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  const filteredRecipes = RECIPES.filter((recipe) => {
    const matchesSearch = recipe.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      recipe.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "Все" || recipe.category.includes(selectedCategory);
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">Библиотека Рецептов</h2>
        <p className="text-sm text-gray-500 mt-1">Просматривайте и открывайте новые идеи для блюд</p>
      </div>

      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Поиск рецептов..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => (
            <Badge
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Badge>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRecipes.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
            onViewDetails={() => setSelectedRecipe(recipe)}
          />
        ))}
      </div>

      {filteredRecipes.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <p>Рецепты не найдены.</p>
          <Button
            variant="link"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("Все");
            }}
          >
            Очистить фильтры
          </Button>
        </div>
      )}

      {selectedRecipe && (
        <RecipeDetailDialog
          recipe={selectedRecipe}
          open={!!selectedRecipe}
          onClose={() => setSelectedRecipe(null)}
        />
      )}
    </div>
  );
}

// Recipe Detail Dialog Component
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/app/components/ui/dialog";
import { Separator } from "@/app/components/ui/separator";
import { Clock, Users, Flame, ChefHat } from "lucide-react";

interface RecipeDetailDialogProps {
  recipe: Recipe;
  open: boolean;
  onClose: () => void;
}

function RecipeDetailDialog({ recipe, open, onClose }: RecipeDetailDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{recipe.name}</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <img
            src={recipe.image}
            alt={recipe.name}
            className="w-full h-64 object-cover rounded-lg"
          />

          <p className="text-gray-600">{recipe.description}</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex items-center gap-2 text-sm">
              <Clock className="h-4 w-4 text-gray-500" />
              <div>
                <div className="font-medium">Подготовка</div>
                <div className="text-gray-500">{recipe.prepTime}</div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <ChefHat className="h-4 w-4 text-gray-500" />
              <div>
                <div className="font-medium">Готовка</div>
                <div className="text-gray-500">{recipe.cookTime}</div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Users className="h-4 w-4 text-gray-500" />
              <div>
                <div className="font-medium">Порций</div>
                <div className="text-gray-500">{recipe.servings}</div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Flame className="h-4 w-4 text-gray-500" />
              <div>
                <div className="font-medium">Калории</div>
                <div className="text-gray-500">{recipe.calories}</div>
              </div>
            </div>
          </div>

          <Separator />

          <div>
            <h3 className="font-semibold mb-3">Ингредиенты</h3>
            <ul className="space-y-2">
              {recipe.ingredients.map((ingredient, index) => (
                <li key={index} className="flex items-start gap-2 text-sm">
                  <span className="text-gray-400 mt-1">•</span>
                  <span>{ingredient}</span>
                </li>
              ))}
            </ul>
          </div>

          <Separator />

          <div>
            <h3 className="font-semibold mb-3">Инструкции</h3>
            <ol className="space-y-3">
              {recipe.instructions.map((instruction, index) => (
                <li key={index} className="flex gap-3 text-sm">
                  <span className="font-semibold text-gray-400 min-w-6">
                    {index + 1}.
                  </span>
                  <span>{instruction}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
