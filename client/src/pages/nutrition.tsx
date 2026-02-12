import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Utensils, Flame, Apple, Plus } from "lucide-react";

const diets = [
  { title: "High Protein Cut", calories: "2200 kcal", macros: "40% P / 30% C / 30% F", type: "Weight Loss" },
  { title: "Lean Bulk", calories: "3200 kcal", macros: "30% P / 50% C / 20% F", type: "Muscle Gain" },
  { title: "Keto Maintenance", calories: "2000 kcal", macros: "25% P / 5% C / 70% F", type: "Maintenance" },
  { title: "Vegan Performance", calories: "2500 kcal", macros: "25% P / 55% C / 20% F", type: "Performance" },
];

export default function Nutrition() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white mb-2">NUTRITION</h2>
          <p className="text-muted-foreground">Dietary plans and meal assignments.</p>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold">
          <Plus className="mr-2 h-4 w-4" /> Create Meal Plan
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {diets.map((diet, i) => (
          <Card key={i} className="bg-card/50 border-white/5 backdrop-blur-sm group hover:border-primary/50 transition-all">
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <div className="h-10 w-10 rounded-full bg-sidebar-accent flex items-center justify-center text-primary border border-white/10 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Utensils className="h-5 w-5" />
                </div>
                <Badge variant="outline" className="border-white/10 text-muted-foreground">
                  {diet.type}
                </Badge>
              </div>
              <CardTitle className="text-lg text-white group-hover:text-primary transition-colors">{diet.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center text-sm text-muted-foreground">
                <Flame className="h-4 w-4 mr-2 text-orange-500" />
                {diet.calories}
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <Apple className="h-4 w-4 mr-2 text-green-500" />
                {diet.macros}
              </div>
              <Button className="w-full mt-2 bg-white/5 hover:bg-white/10 text-white border-0">
                Assign to Member
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-8 mt-8">
        <Card className="col-span-2 bg-card/50 border-white/5 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white">Meal Database</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: "Grilled Chicken Breast & Rice", cals: 450, p: "45g", c: "50g", f: "8g" },
                { name: "Salmon & Asparagus", cals: 520, p: "38g", c: "12g", f: "32g" },
                { name: "Oatmeal Protein Bowl", cals: 380, p: "25g", c: "55g", f: "6g" },
                { name: "Lean Beef Stir Fry", cals: 480, p: "40g", c: "45g", f: "15g" },
              ].map((meal, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-md bg-white/5 hover:bg-white/10 transition-colors cursor-pointer">
                  <div>
                    <p className="font-medium text-white">{meal.name}</p>
                    <p className="text-xs text-muted-foreground">{meal.cals} kcal</p>
                  </div>
                  <div className="flex gap-3 text-xs text-muted-foreground">
                    <span className="text-blue-400">P: {meal.p}</span>
                    <span className="text-yellow-400">C: {meal.c}</span>
                    <span className="text-red-400">F: {meal.f}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-primary/10 border-primary/20 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-primary">Quick Stats</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Most Assigned Plan</p>
              <p className="text-2xl font-bold text-white">High Protein Cut</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Members on Plans</p>
              <p className="text-2xl font-bold text-white">843 <span className="text-sm font-normal text-muted-foreground">/ 1248</span></p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
