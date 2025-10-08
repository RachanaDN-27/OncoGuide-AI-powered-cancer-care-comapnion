
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Loader2, User as UserIcon, Camera } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { useUser, useAuth } from "@/firebase";
import { useDoc } from "@/firebase/firestore/use-doc";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useTheme } from "next-themes";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const profileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  age: z.coerce.number().min(1, "Please enter a valid age.").max(120),
  disease: z.string().min(3, "Please specify your condition."),
  symptoms: z.string().min(10, "Please describe your symptoms in more detail."),
  prescription: z.string().optional(),
  expectations: z
    .string()
    .min(10, "Please tell us what you expect from the app."),
  photoURL: z.string().optional(),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

function ThemeToggle() {
    const { setTheme, theme } = useTheme();
    // Dummy form for ThemeToggle since it's not part of the main profile form
    const themeForm = useForm();

    return (
      <Form {...themeForm}>
        <RadioGroup
            value={theme}
            onValueChange={setTheme}
            className="grid max-w-md grid-cols-2 gap-8 pt-2"
        >
            <FormItem>
                <FormLabel className="[&:has([data-state=checked])>div]:border-primary">
                    <FormControl>
                        <RadioGroupItem value="light" className="sr-only" />
                    </FormControl>
                    <div className="items-center rounded-md border-2 border-muted p-1 hover:border-accent">
                        <div className="space-y-2 rounded-sm bg-[#ecedef] p-2">
                            <div className="space-y-2 rounded-md bg-white p-2 shadow-sm">
                                <div className="h-2 w-[80px] rounded-lg bg-[#ecedef]" />
                                <div className="h-2 w-[100px] rounded-lg bg-[#ecedef]" />
                            </div>
                            <div className="flex items-center space-x-2 rounded-md bg-white p-2 shadow-sm">
                                <div className="h-4 w-4 rounded-full bg-[#ecedef]" />
                                <div className="h-2 w-[100px] rounded-lg bg-[#ecedef]" />
                            </div>
                            <div className="flex items-center space-x-2 rounded-md bg-white p-2 shadow-sm">
                                <div className="h-4 w-4 rounded-full bg-[#ecedef]" />
                                <div className="h-2 w-[100px] rounded-lg bg-[#ecedef]" />
                            </div>
                        </div>
                    </div>
                    <span className="block w-full p-2 text-center font-normal">
                        Light
                    </span>
                </FormLabel>
            </FormItem>
             <FormItem>
                <FormLabel className="[&:has([data-state=checked])>div]:border-primary">
                    <FormControl>
                        <RadioGroupItem value="dark" className="sr-only" />
                    </FormControl>
                    <div className="items-center rounded-md border-2 border-muted bg-popover p-1 hover:border-accent">
                        <div className="space-y-2 rounded-sm bg-slate-950 p-2">
                        <div className="space-y-2 rounded-md bg-slate-800 p-2 shadow-sm">
                            <div className="h-2 w-[80px] rounded-lg bg-slate-400" />
                            <div className="h-2 w-[100px] rounded-lg bg-slate-400" />
                        </div>
                        <div className="flex items-center space-x-2 rounded-md bg-slate-800 p-2 shadow-sm">
                            <div className="h-4 w-4 rounded-full bg-slate-400" />
                            <div className="h-2 w-[100px] rounded-lg bg-slate-400" />
                        </div>
                        <div className="flex items-center space-x-2 rounded-md bg-slate-800 p-2 shadow-sm">
                            <div className="h-4 w-4 rounded-full bg-slate-400" />
                            <div className="h-2 w-[100px] rounded-lg bg-slate-400" />
                        </div>
                        </div>
                    </div>
                    <span className="block w-full p-2 text-center font-normal">
                        Dark
                    </span>
                </FormLabel>
            </FormItem>
        </RadioGroup>
      </Form>
    )
}


export default function ProfilePage() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useUser();
  const auth = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const userRef = user ? { id: user.uid, path: `users` } : null;
  const { data: profile, loading: profileLoading, setDoc } = useDoc<ProfileFormValues>(userRef);

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      age: undefined,
      disease: "",
      symptoms: "",
      prescription: "",
      expectations: "",
      photoURL: "",
    },
  });

  const photoUrlValue = form.watch("photoURL");

  useEffect(() => {
    if (profile) {
      form.reset({
        name: profile.name || user?.displayName || "",
        email: user?.email || profile.email || "",
        phone: profile.phone || "",
        age: profile.age || undefined,
        disease: profile.disease || "",
        symptoms: profile.symptoms || "",
        prescription: profile.prescription || "",
        expectations: profile.expectations || "",
        photoURL: profile.photoURL || user?.photoURL || "",
      });
    } else if (user && !profileLoading) {
      form.reset({
        name: user.displayName || "",
        email: user.email || "",
        phone: "",
        age: undefined,
        disease: "",
        symptoms: "",
        prescription: "",
        expectations: "",
        photoURL: user.photoURL || "",
      });
    }
  }, [profile, user, profileLoading, form]);

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        form.setValue("photoURL", reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  async function onSubmit(data: ProfileFormValues) {
    if (!userRef || !auth.updateUserProfile) return;
    setIsLoading(true);
    
    try {
        const fullData = {
            ...data,
            email: user?.email, // ensure email from auth is saved
        };
        
        await setDoc(fullData);
        await auth.updateUserProfile({ displayName: data.name, photoURL: data.photoURL });
        
        toast({
          title: "Profile Saved!",
          description: "Your profile has been successfully updated.",
        });
    } catch(error) {
        console.error("Error saving profile: ", error);
        toast({
            title: "Error",
            description: "There was a problem saving your profile. Please try again.",
            variant: "destructive",
        })
    } finally {
        setIsLoading(false);
    }
  }

  if (profileLoading) {
    return (
         <div className="p-4 sm:p-6 lg:p-8 space-y-8 max-w-4xl mx-auto">
            <PageHeader
                title="Your Profile"
                description="This information helps us personalize your experience. It will be stored securely."
            />
            <Card>
                <CardHeader>
                    <CardTitle>Patient Details</CardTitle>
                    <CardDescription>
                        Please fill out your information as accurately as possible.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                   <div className="space-y-2">
                       <Skeleton className="h-4 w-24" />
                       <Skeleton className="h-10 w-full" />
                   </div>
                   <div className="space-y-2">
                       <Skeleton className="h-4 w-24" />
                       <Skeleton className="h-10 w-full" />
                   </div>
                   <div className="space-y-2">
                       <Skeleton className="h-4 w-24" />
                       <Skeleton className="h-20 w-full" />
                   </div>
                   <Skeleton className="h-10 w-32" />
                </CardContent>
            </Card>
        </div>
    )
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 max-w-4xl mx-auto">
      <PageHeader
        title="Your Profile"
        description="This information helps us personalize your experience. It will be stored securely."
      />
      <Card>
        <CardHeader>
          <CardTitle>Patient Details</CardTitle>
          <CardDescription>
            Please fill out your information as accurately as possible.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="relative group cursor-pointer" onClick={handleAvatarClick}>
                    <Avatar className="w-24 h-24 text-4xl">
                        <AvatarImage src={photoUrlValue || undefined} alt={form.getValues("name")} />
                        <AvatarFallback className="bg-primary text-primary-foreground">
                            {form.getValues("name")?.charAt(0) || <UserIcon />}
                        </AvatarFallback>
                    </Avatar>
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                       <Camera className="w-8 h-8 text-white"/>
                    </div>
                </div>
                 <Input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    className="hidden"
                    accept="image/png, image/jpeg, image/gif"
                />
                <div className="space-y-1">
                    <h3 className="text-2xl font-bold">{form.getValues("name") || "Update Your Profile"}</h3>
                    <p className="text-muted-foreground">{user?.email}</p>
                    <Button type="button" variant="outline" size="sm" onClick={handleAvatarClick}>
                        Change Photo
                    </Button>
                </div>
              </div>


              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Jane Doe" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="age"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Age</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g., 55" {...field} value={field.value ?? ''} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., jane.doe@example.com" {...field} value={field.value ?? ''} disabled />
                      </FormControl>
                      <FormDescription>Your email is linked to your login and cannot be changed.</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone Number</FormLabel>
                      <FormControl>
                        <Input type="tel" placeholder="e.g., (555) 123-4567" {...field} value={field.value ?? ''}/>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="disease"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Disease / Condition</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g., Stage II Breast Cancer"
                        {...field}
                         value={field.value ?? ''}
                      />
                    </FormControl>
                    <FormDescription>
                      Please provide your primary diagnosis.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="symptoms"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Current Symptoms</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Describe any symptoms you are currently experiencing."
                        rows={4}
                        {...field}
                         value={field.value ?? ''}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="prescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Current Medications / Prescriptions</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="List any medications or treatments you are currently on. (Optional)"
                        rows={4}
                        {...field}
                         value={field.value ?? ''}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="expectations"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>What do you expect from this app?</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., I'm looking for help managing my treatment side effects and connecting with others."
                        rows={4}
                        {...field}
                        value={field.value ?? ''}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" disabled={isLoading}>
                {isLoading && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                Save Profile
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
          <CardDescription>
            Choose how you would like the app to look.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <ThemeToggle />
        </CardContent>
      </Card>
    </div>
  );
}

    

    