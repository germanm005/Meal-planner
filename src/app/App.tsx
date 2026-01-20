import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";
import { WeeklyPlanner } from "@/app/components/WeeklyPlanner";
import { RecipeLibrary } from "@/app/components/RecipeLibrary";
import { UtensilsCrossed, Calendar } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState("planner");

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-3">
            <UtensilsCrossed className="h-8 w-8 text-orange-600" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-green-600 bg-clip-text text-transparent">
              Планировщик Питания
            </h1>
          </div>
          <p className="text-gray-600">Планируйте недельное меню и открывайте новые рецепты</p>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
            <TabsTrigger value="planner" className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Недельный План
            </TabsTrigger>
            <TabsTrigger value="recipes" className="flex items-center gap-2">
              <UtensilsCrossed className="h-4 w-4" />
              Библиотека Рецептов
            </TabsTrigger>
          </TabsList>

          <TabsContent value="planner" className="mt-0">
            <WeeklyPlanner />
          </TabsContent>

          <TabsContent value="recipes" className="mt-0">
            <RecipeLibrary />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}