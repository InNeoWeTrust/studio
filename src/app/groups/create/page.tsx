
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from 'next/link';
import { ArrowLeft, PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import { createGroup } from "@/lib/groups-service";
import { GROUP_CATEGORIES } from "@/lib/groups-data";

export default function CreateGroupPage() {
  const router = useRouter();
  const { user } = useAuth();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [privacy, setPrivacy] = useState<"public" | "private" | "invite-only">("public");


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
        toast({
            variant: "destructive",
            title: "Authentication Error",
            description: "You must be logged in to create a group.",
        });
        return;
    }

    if (!name || !description || !category || !location) {
        toast({
            variant: "destructive",
            title: "Missing Information",
            description: "Please fill out all required fields.",
        });
        return;
    }

    setIsLoading(true);

    const groupData = {
        name,
        description,
        category,
        location: { city: location },
        privacy,
        imageUrl: `https://picsum.photos/seed/${name.replace(/\s/g, '-')}/600/400`,
        trustBadges: [],
        chatEnabled: false,
    };

    const newGroupId = await createGroup(user.uid, groupData);

    setIsLoading(false);

    if (newGroupId) {
        toast({
            title: "Group Created!",
            description: `The group "${name}" has been successfully created.`,
        });
        router.push(`/groups/${newGroupId}`);
    } else {
        toast({
            variant: "destructive",
            title: "Error",
            description: "Could not create the group. Please try again.",
        });
    }
  };
  
  if (!user) {
     router.push('/login');
     return null;
  }

  return (
    <div className="flex flex-col h-screen bg-background">
      <header className="flex items-center justify-between p-4 border-b shrink-0 gap-4">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/groups">
              <ArrowLeft />
            </Link>
          </Button>
          <div>
            <h1 className="text-xl font-bold">Create New Group</h1>
            <p className="text-xs text-muted-foreground">Build a new community space on Voz.</p>
          </div>
        </div>
      </header>
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Group Details</CardTitle>
              <CardDescription>
                Fill out the form below to set up your new community group.
              </CardDescription>
            </CardHeader>
            <form onSubmit={handleSubmit}>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Group Name</Label>
                  <Input id="name" placeholder="e.g., East Austin Neighborhood Watch" required value={name} onChange={e => setName(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe the purpose and goals of your group."
                    required
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="category">Category</Label>
                        <Select required onValueChange={setCategory}>
                            <SelectTrigger id="category">
                                <SelectValue placeholder="Select a category" />
                            </SelectTrigger>
                            <SelectContent>
                                {GROUP_CATEGORIES.map(cat => (
                                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="location">Primary City/Location</Label>
                        <Input id="location" placeholder="e.g., Austin, TX" required value={location} onChange={e => setLocation(e.target.value)} />
                    </div>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="privacy">Privacy Level</Label>
                     <Select required onValueChange={(v) => setPrivacy(v as any)} defaultValue="public">
                        <SelectTrigger id="privacy">
                            <SelectValue placeholder="Select privacy level" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="public">Public - Anyone can see and join.</SelectItem>
                            <SelectItem value="private">Private - People can request to join.</SelectItem>
                            <SelectItem value="invite-only">Invite-Only - Members must be invited.</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                 <div className="pt-4 flex justify-end">
                     <Button type="submit" disabled={isLoading}>
                      <PlusCircle className="mr-2" />
                      {isLoading ? "Creating Group..." : "Create Group"}
                    </Button>
                </div>
              </CardContent>
            </form>
          </Card>
        </div>
      </main>
    </div>
  );
}
