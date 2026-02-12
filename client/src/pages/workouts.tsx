import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { PlayCircle, Clock, Plus, Dumbbell } from "lucide-react";

const exercises = [
  { id: 1, name: "Barbell Squat", category: "Legs", machine: "Squat Rack", difficulty: "Hard" },
  { id: 2, name: "Bench Press", category: "Chest", machine: "Bench Press", difficulty: "Medium" },
  { id: 3, name: "Lat Pulldown", category: "Back", machine: "Cable Machine", difficulty: "Easy" },
  { id: 4, name: "Deadlift", category: "Back/Legs", machine: "Platform", difficulty: "Hard" },
  { id: 5, name: "Shoulder Press", category: "Shoulders", machine: "Dumbbells", difficulty: "Medium" },
  { id: 6, name: "Leg Press", category: "Legs", machine: "Leg Press Machine", difficulty: "Medium" },
];

const routines = [
  { title: "Hypertrophy Push", duration: "60 min", level: "Intermediate", exercises: 6 },
  { title: "Powerlifting Legs", duration: "90 min", level: "Advanced", exercises: 4 },
  { title: "Beginner Full Body", duration: "45 min", level: "Beginner", exercises: 8 },
  { title: "HIIT Cardio Core", duration: "30 min", level: "All Levels", exercises: 12 },
];

export default function Workouts() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white mb-2">WORKOUTS</h2>
          <p className="text-muted-foreground">Manage exercise library and assign routines.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="border-white/10 text-white hover:bg-white/5">
            Create Routine
          </Button>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold">
            <Plus className="mr-2 h-4 w-4" /> Add Exercise
          </Button>
        </div>
      </div>

      <Tabs defaultValue="exercises" className="w-full">
        <TabsList className="bg-white/5 border border-white/5">
          <TabsTrigger value="exercises" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-muted-foreground">
            Exercises Library
          </TabsTrigger>
          <TabsTrigger value="routines" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-muted-foreground">
            Routines & Plans
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="exercises" className="mt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {exercises.map((ex) => (
              <Card key={ex.id} className="bg-card/50 border-white/5 backdrop-blur-sm overflow-hidden group hover:border-primary/50 transition-colors cursor-pointer">
                <div className="relative aspect-video">
                  <img src="/workout-placeholder.png" alt={ex.name} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <PlayCircle className="h-12 w-12 text-primary" />
                  </div>
                  <Badge className="absolute top-2 right-2 bg-black/60 text-white border-0 backdrop-blur-md">
                    {ex.category}
                  </Badge>
                </div>
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-white text-lg">{ex.name}</CardTitle>
                    <Badge variant="outline" className={`text-xs ${
                      ex.difficulty === 'Hard' ? 'text-destructive border-destructive/50' : 
                      ex.difficulty === 'Medium' ? 'text-yellow-500 border-yellow-500/50' : 
                      'text-green-500 border-green-500/50'
                    }`}>
                      {ex.difficulty}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Dumbbell className="h-4 w-4 mr-2" />
                    {ex.machine}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="routines" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {routines.map((routine, i) => (
              <Card key={i} className="bg-card/50 border-white/5 backdrop-blur-sm hover:bg-white/5 transition-colors cursor-pointer">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-xl text-white">{routine.title}</CardTitle>
                    <Badge className="bg-primary/20 text-primary border-0">{routine.level}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" /> {routine.duration}
                    </div>
                    <div className="flex items-center">
                      <Dumbbell className="h-4 w-4 mr-1" /> {routine.exercises} Exercises
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="pt-0">
                  <Button variant="ghost" className="w-full text-primary hover:text-primary hover:bg-primary/10 -ml-2 justify-start">
                    View Routine Details &rarr;
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
