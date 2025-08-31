
"use client";

import { useState, useEffect } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ALERT_CATEGORIES, type AlertCategory } from "@/lib/data";
import { useToast } from "@/hooks/use-toast";
import {
  UserCircle,
  MapPin,
  ShieldCheck,
  Award,
  Palette,
  HelpCircle,
  LogOut,
  UserPlus,
  CalendarPlus,
  HeartHandshake,
  Megaphone,
} from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

const LOCAL_STORAGE_KEY_CATEGORIES = "voz-alerts-categories";
const LOCAL_STORAGE_KEY_PROFILE = "voz-user-profile";

const SettingsSection = ({
  icon,
  title,
  description,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  children: React.ReactNode;
}) => (
  <Card className="overflow-hidden">
    <CardHeader className="flex flex-row items-start gap-4 space-y-0 bg-muted/50 p-6">
      <div className="shrink-0">{icon}</div>
      <div className="flex-grow">
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </div>
    </CardHeader>
    <CardContent className="p-6 text-sm">{children}</CardContent>
  </Card>
);

const BadgeItem = ({ icon, name }: { icon: React.ReactNode; name: string }) => (
    <div className="flex flex-col items-center gap-2 text-center p-2 rounded-lg bg-muted/50">
      <div className="flex items-center justify-center size-12 rounded-full bg-background border text-primary">
        {icon}
      </div>
      <span className="text-xs font-medium">{name}</span>
    </div>
  );
  
const EDUCATION_LEVELS = ["High School", "Undergraduate", "Graduate", "Postgraduate", "Other"];
const FIELDS_OF_STUDY = ["Computer Science", "Arts & Humanities", "Healthcare", "Business", "Social Sciences", "STEM", "Law", "Other"];


export function SettingsForm() {
  const { user, signOut } = useAuth();
  const [selectedCategories, setSelectedCategories] = useState<Set<AlertCategory>>(
    new Set(ALERT_CATEGORIES)
  );
  const [radius, setRadius] = useState([5]);
  const [profile, setProfile] = useState({
    educationLevel: "",
    fieldOfStudy: "",
    location: ""
  });
  const { toast } = useToast();

  useEffect(() => {
    // Load alert categories from local storage
    const storedCategories = localStorage.getItem(LOCAL_STORAGE_KEY_CATEGORIES);
    if (storedCategories) {
      try {
        const parsed = JSON.parse(storedCategories);
        if (Array.isArray(parsed)) {
          setSelectedCategories(new Set(parsed));
        }
      } catch (error) {
        console.error("Failed to parse categories from local storage", error);
      }
    }

    // Load user profile from local storage
    const storedProfile = localStorage.getItem(LOCAL_STORAGE_KEY_PROFILE);
    if (storedProfile) {
        try {
            const parsed = JSON.parse(storedProfile);
            setProfile(parsed);
        } catch (error) {
            console.error("Failed to parse profile from local storage", error);
        }
    }
  }, []);

  const handleCategoryChange = (
    category: AlertCategory,
    isSelected: boolean
  ) => {
    setSelectedCategories((prev) => {
      const newSet = new Set(prev);
      if (isSelected) {
        newSet.add(category);
      } else {
        newSet.delete(category);
      }
      return newSet;
    });
  };

  const handleProfileChange = (field: keyof typeof profile, value: string) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  }

  const handleSaveChanges = () => {
    localStorage.setItem(
      LOCAL_STORAGE_KEY_CATEGORIES,
      JSON.stringify(Array.from(selectedCategories))
    );
    localStorage.setItem(LOCAL_STORAGE_KEY_PROFILE, JSON.stringify(profile));
    toast({
      title: "Settings Saved",
      description: "Your preferences and profile information have been updated.",
    });
  };
  
  const handleSignOut = async () => {
    try {
      await signOut();
      toast({ title: "Signed Out", description: "You have been successfully signed out." });
      // The auth provider will redirect to the login page.
    } catch (error) {
      toast({ variant: "destructive", title: "Sign Out Failed", description: "Could not sign you out. Please try again."});
    }
  }


  return (
    <div className="space-y-8">
      <div className="grid gap-8">
        <div className="space-y-8">
          {/* Account & Identity */}
          <SettingsSection
            icon={<UserCircle className="size-8 text-primary" />}
            title="Account & Identity"
            description="Manage your profile, login methods, and language."
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src={user?.photoURL || undefined} />
                    <AvatarFallback>
                      {user?.isAnonymous ? "A" : user?.email?.charAt(0).toUpperCase() || "U"}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">
                      {user?.isAnonymous ? "Anonymous User" : user?.displayName || user?.email}
                    </p>
                    <p className="text-xs text-muted-foreground break-all">
                      UID: {user?.uid}
                    </p>
                  </div>
                </div>
                {user?.isAnonymous ? (
                    <Button variant="outline" size="sm">
                       <UserPlus className="mr-2"/>
                       Link Account
                    </Button>
                ) : (
                    <Button variant="outline" size="sm">
                      Edit Profile
                    </Button>
                )}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="education-level">Education Level</Label>
                  <Select value={profile.educationLevel} onValueChange={(v) => handleProfileChange('educationLevel', v)}>
                    <SelectTrigger id="education-level">
                      <SelectValue placeholder="Select your education level" />
                    </SelectTrigger>
                    <SelectContent>
                      {EDUCATION_LEVELS.map(level => <SelectItem key={level} value={level}>{level}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="field-of-study">Field of Study</Label>
                  <Select value={profile.fieldOfStudy} onValueChange={(v) => handleProfileChange('fieldOfStudy', v)}>
                    <SelectTrigger id="field-of-study">
                      <SelectValue placeholder="Select your field of study" />
                    </SelectTrigger>
                    <SelectContent>
                       {FIELDS_OF_STUDY.map(field => <SelectItem key={field} value={field}>{field}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="location">Location (City, State)</Label>
                  <Input id="location" placeholder="e.g., Los Angeles, CA" value={profile.location} onChange={(e) => handleProfileChange('location', e.target.value)} />
                </div>
              </div>
              <div className="flex items-center justify-between">
                <Label>{user?.isAnonymous ? "Anonymous Session" : "Login Method"}</Label>
                <Button variant="destructive" size="sm" onClick={handleSignOut}>
                  <LogOut className="mr-2"/>
                  Logout
                </Button>
              </div>
              <div>
                <Label htmlFor="language-select" className="mb-2 block">
                  Language Preference
                </Label>
                <Select defaultValue="en">
                  <SelectTrigger id="language-select" className="w-[180px]">
                    <SelectValue placeholder="Select language" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="es">Español</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </SettingsSection>

          {/* Location & Alerts */}
          <SettingsSection
            icon={<MapPin className="size-8 text-primary" />}
            title="Location & Alerts"
            description="Control your location settings and what you get notified about."
          >
            <div className="space-y-6">
              <div>
                <Label>Home Radius: {radius[0]} miles</Label>
                <Slider
                  defaultValue={[5]}
                  max={50}
                  step={1}
                  onValueChange={setRadius}
                  className="mt-2"
                />
                <p className="text-xs text-muted-foreground mt-1">Set the default alert radius around your location.</p>
              </div>
              <div>
                <h4 className="mb-2 font-medium">Alert Categories</h4>
                <div className="grid grid-cols-2 gap-4">
                  {ALERT_CATEGORIES.map((category) => (
                    <div key={category} className="flex items-center space-x-2">
                      <Checkbox
                        id={category}
                        checked={selectedCategories.has(category)}
                        onCheckedChange={(checked) =>
                          handleCategoryChange(category, !!checked)
                        }
                      />
                      <Label htmlFor={category} className="font-normal">
                        {category}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="mb-2 font-medium">Notification Preferences</h4>
                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <Label htmlFor="push-alerts">Push Alerts</Label>
                        <Switch id="push-alerts" defaultChecked />
                    </div>
                     <div className="flex items-center justify-between">
                        <Label htmlFor="quiet-hours">Quiet Hours (10pm - 8am)</Label>
                        <Switch id="quiet-hours" />
                    </div>
                </div>
              </div>
            </div>
          </SettingsSection>

          {/* Privacy & Safety */}
          <SettingsSection
            icon={<ShieldCheck className="size-8 text-primary" />}
            title="Privacy & Safety"
            description="Adjust your privacy settings for reporting and location sharing."
          >
            <div className="space-y-4">
               <div className="flex items-center justify-between">
                    <Label htmlFor="anonymous-mode">Anonymous Mode While Streaming</Label>
                    <Switch id="anonymous-mode" defaultChecked/>
                </div>
                <div className="flex items-center justify-between">
                    <Label htmlFor="location-sharing">Location Sharing (Approximate)</Label>
                    <Switch id="location-sharing" defaultChecked/>
                </div>
                <div className="flex items-center justify-between">
                    <Label htmlFor="data-privacy">Contribute Anonymous Analytics</Label>
                    <Switch id="data-privacy" />
                </div>
                 <div className="flex items-center justify-between pt-4">
                    <p className="font-medium">Trusted Circle</p>
                    <Button variant="outline" size="sm">Manage</Button>
                </div>
            </div>
          </SettingsSection>

          {/* Verification & Trust */}
            <SettingsSection
                icon={<Award className="size-8 text-primary" />}
                title="Verification & Trust"
                description="View your contribution history and community standing."
            >
                <Tabs defaultValue="trust">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="history">Report History</TabsTrigger>
                        <TabsTrigger value="trust">Trust & Badges</TabsTrigger>
                    </TabsList>
                    <TabsContent value="history" className="mt-4">
                        <p className="text-muted-foreground">You haven&apos;t reported any incidents yet.</p>
                    </TabsContent>
                    <TabsContent value="trust" className="mt-4 space-y-8">
                        <div className="text-center">
                            <p className="text-6xl font-bold">78</p>
                            <p className="text-muted-foreground">Your community trust score.</p>
                            <a href="#" className="text-xs text-primary hover:underline mt-2 inline-block">Learn how this is calculated</a>
                        </div>
                        <div>
                             <h4 className="text-center font-semibold mb-4">Your Badges</h4>
                             <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-4">
                                 <BadgeItem icon={<HeartHandshake />} name="Community Builder" />
                                 <BadgeItem icon={<Megaphone />} name="First Report" />
                                 <BadgeItem icon={<ShieldCheck />} name="Verified Reporter" />
                                 <BadgeItem icon={<CalendarPlus />} name="Event Host" />
                            </div>
                        </div>
                    </TabsContent>
                </Tabs>
            </SettingsSection>


          {/* App Preferences */}
          <SettingsSection
            icon={<Palette className="size-8 text-primary" />}
            title="App Preferences"
            description="Customize the look and feel of the app."
          >
             <div className="space-y-6">
                <div>
                    <Label htmlFor="theme-select" className="mb-2 block">
                    Theme
                    </Label>
                    <Select defaultValue="system">
                    <SelectTrigger id="theme-select" className="w-[180px]">
                        <SelectValue placeholder="Select theme" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="light">Light</SelectItem>
                        <SelectItem value="dark">Dark</SelectItem>
                        <SelectItem value="system">System</SelectItem>
                    </SelectContent>
                    </Select>
                </div>
                <div>
                    <Label>Accessibility</Label>
                    <div className="space-y-2 mt-2">
                         <div className="flex items-center justify-between">
                            <Label htmlFor="text-to-speech" className="font-normal">Enable Text-to-Speech</Label>
                            <Switch id="text-to-speech" />
                        </div>
                    </div>
                </div>
             </div>
          </SettingsSection>
          
          {/* Support & Info */}
            <SettingsSection
                icon={<HelpCircle className="size-8 text-primary" />}
                title="Support & Info"
                description="Get help, contact us, and read our policies."
            >
                 <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger>FAQ & Help Center</AccordionTrigger>
                        <AccordionContent>
                        Visit our help center for answers to common questions.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger>Contact Support</AccordionTrigger>
                        <AccordionContent>
                        Email us at support@vozalerts.com for assistance.
                        </AccordionContent>
                    </AccordionItem>
                     <AccordionItem value="item-3">
                        <AccordionTrigger>Terms of Service</AccordionTrigger>
                        <AccordionContent>
                        Read our terms of service here.
                        </AccordionContent>
                    </AccordionItem>
                     <AccordionItem value="item-4">
                        <AccordionTrigger>Privacy Policy</AccordionTrigger>
                        <AccordionContent>
                        Your privacy is important to us. Read our policy.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-5">
                        <AccordionTrigger>About Voz</AccordionTrigger>
                        <AccordionContent>
                        Learn about our mission to build a safer community.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </SettingsSection>


          <div className="flex justify-end">
            <Button onClick={handleSaveChanges}>Save Preferences</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

    
