import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Search, Plus, Filter, MoreHorizontal } from "lucide-react";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";

const members = [
  { id: "M001", name: "Alice Freeman", status: "Active", plan: "Platinum", nextBill: "Oct 24, 2024", joined: "Jan 12, 2023" },
  { id: "M002", name: "Bob Smith", status: "Expired", plan: "Gold", nextBill: "-", joined: "Mar 05, 2023" },
  { id: "M003", name: "Charlie Davis", status: "Active", plan: "Silver", nextBill: "Oct 28, 2024", joined: "Jun 18, 2023" },
  { id: "M004", name: "Diana Prince", status: "Active", plan: "Platinum", nextBill: "Oct 24, 2024", joined: "Aug 22, 2023" },
  { id: "M005", name: "Ethan Hunt", status: "Pending", plan: "Gold", nextBill: "Nov 01, 2024", joined: "Oct 20, 2024" },
  { id: "M006", name: "Fiona Gallagher", status: "Active", plan: "Silver", nextBill: "Oct 25, 2024", joined: "Feb 14, 2024" },
];

export default function Members() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white mb-2">MEMBERS</h2>
          <p className="text-muted-foreground">Manage gym memberships and profiles.</p>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold">
          <Plus className="mr-2 h-4 w-4" /> Add Member
        </Button>
      </div>

      <Card className="bg-card/50 border-white/5 backdrop-blur-sm">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-white text-lg">Member Directory</CardTitle>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search members..." 
                  className="pl-9 w-[200px] bg-background/50 border-white/10 text-white placeholder:text-muted-foreground/50 focus:border-primary"
                />
              </div>
              <Button variant="outline" size="icon" className="border-white/10 text-muted-foreground hover:text-white hover:bg-white/5">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="border-white/5 hover:bg-transparent">
                <TableHead className="text-muted-foreground font-medium">ID</TableHead>
                <TableHead className="text-muted-foreground font-medium">Name</TableHead>
                <TableHead className="text-muted-foreground font-medium">Status</TableHead>
                <TableHead className="text-muted-foreground font-medium">Plan</TableHead>
                <TableHead className="text-muted-foreground font-medium">Next Bill</TableHead>
                <TableHead className="text-muted-foreground font-medium">Joined</TableHead>
                <TableHead className="text-right text-muted-foreground font-medium">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {members.map((member) => (
                <TableRow key={member.id} className="border-white/5 hover:bg-white/5 transition-colors">
                  <TableCell className="font-mono text-xs text-muted-foreground">{member.id}</TableCell>
                  <TableCell className="font-medium text-white">{member.name}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`
                      ${member.status === 'Active' ? 'border-primary/50 text-primary bg-primary/10' : ''}
                      ${member.status === 'Expired' ? 'border-destructive/50 text-destructive bg-destructive/10' : ''}
                      ${member.status === 'Pending' ? 'border-yellow-500/50 text-yellow-500 bg-yellow-500/10' : ''}
                    `}>
                      {member.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-white">{member.plan}</TableCell>
                  <TableCell className="text-muted-foreground">{member.nextBill}</TableCell>
                  <TableCell className="text-muted-foreground">{member.joined}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0 text-muted-foreground hover:text-white">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="bg-card border-white/10 text-white">
                        <DropdownMenuItem className="focus:bg-white/10 cursor-pointer">View Profile</DropdownMenuItem>
                        <DropdownMenuItem className="focus:bg-white/10 cursor-pointer">Edit Details</DropdownMenuItem>
                        <DropdownMenuItem className="focus:bg-white/10 cursor-pointer text-destructive focus:text-destructive">Suspend Membership</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
