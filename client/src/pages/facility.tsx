import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export default function Facility() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white mb-2">FACILITY MAP</h2>
          <p className="text-muted-foreground">Live machine status and gym floor plan.</p>
        </div>
        <div className="flex gap-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground bg-white/5 px-3 py-1 rounded-full border border-white/5">
            <span className="h-2 w-2 rounded-full bg-green-500"></span> Available
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground bg-white/5 px-3 py-1 rounded-full border border-white/5">
            <span className="h-2 w-2 rounded-full bg-red-500"></span> Occupied
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground bg-white/5 px-3 py-1 rounded-full border border-white/5">
            <span className="h-2 w-2 rounded-full bg-yellow-500"></span> Maintenance
          </div>
        </div>
      </div>

      <Card className="bg-card/50 border-white/5 backdrop-blur-sm overflow-hidden">
        <CardContent className="p-0 relative">
          <img 
            src="/gym-floor-plan.png" 
            alt="Gym Floor Plan" 
            className="w-full h-auto object-cover opacity-90 min-h-[500px]"
          />
          
          {/* Interactive Hotspots (Mock Positions) */}
          <div className="absolute inset-0">
             {/* Cardio Zone */}
             <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="absolute top-[20%] left-[15%] h-6 w-6 rounded-full bg-green-500 animate-pulse border-2 border-white/20 cursor-pointer hover:scale-125 transition-transform" />
                </TooltipTrigger>
                <TooltipContent className="bg-card border-white/10 text-white">
                  <p className="font-bold">Treadmill #04</p>
                  <p className="text-xs text-green-400">Available</p>
                </TooltipContent>
              </Tooltip>
             </TooltipProvider>

             <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="absolute top-[25%] left-[18%] h-6 w-6 rounded-full bg-red-500 border-2 border-white/20 cursor-pointer hover:scale-125 transition-transform" />
                </TooltipTrigger>
                <TooltipContent className="bg-card border-white/10 text-white">
                  <p className="font-bold">Treadmill #05</p>
                  <p className="text-xs text-red-400">Occupied (24 mins)</p>
                </TooltipContent>
              </Tooltip>
             </TooltipProvider>

             {/* Weights Zone */}
             <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="absolute bottom-[30%] right-[25%] h-8 w-8 rounded-full bg-yellow-500 border-2 border-white/20 cursor-pointer hover:scale-125 transition-transform flex items-center justify-center text-[10px] font-bold text-black">
                    !
                  </div>
                </TooltipTrigger>
                <TooltipContent className="bg-card border-white/10 text-white">
                  <p className="font-bold">Cable Cross #02</p>
                  <p className="text-xs text-yellow-400">Maintenance Required</p>
                </TooltipContent>
              </Tooltip>
             </TooltipProvider>

             {/* Free Weights */}
             <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="absolute bottom-[20%] right-[15%] h-6 w-6 rounded-full bg-red-500 border-2 border-white/20 cursor-pointer hover:scale-125 transition-transform" />
                </TooltipTrigger>
                <TooltipContent className="bg-card border-white/10 text-white">
                  <p className="font-bold">Squat Rack #01</p>
                  <p className="text-xs text-red-400">Occupied</p>
                </TooltipContent>
              </Tooltip>
             </TooltipProvider>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-card/50 border-white/5 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white">Zone Usage</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1 text-muted-foreground">
                  <span>Cardio</span>
                  <span>85%</span>
                </div>
                <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-[85%]"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1 text-muted-foreground">
                  <span>Free Weights</span>
                  <span>92%</span>
                </div>
                <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-orange-500 w-[92%]"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1 text-muted-foreground">
                  <span>Functional</span>
                  <span>45%</span>
                </div>
                <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 w-[45%]"></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-card/50 border-white/5 backdrop-blur-sm md:col-span-2">
           <CardHeader>
            <CardTitle className="text-white">Maintenance Alerts</CardTitle>
           </CardHeader>
           <CardContent>
            <div className="space-y-2">
              <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-md flex justify-between items-center">
                <span className="text-yellow-200 font-medium">Cable Cross #02 - Cable fraying detected</span>
                <Badge variant="outline" className="border-yellow-500/50 text-yellow-500">Urgent</Badge>
              </div>
              <div className="p-3 bg-white/5 border border-white/10 rounded-md flex justify-between items-center">
                <span className="text-muted-foreground">Treadmill #08 - Routine service due</span>
                <Badge variant="outline" className="border-white/20 text-muted-foreground">Scheduled</Badge>
              </div>
            </div>
           </CardContent>
        </Card>
      </div>
    </div>
  );
}
