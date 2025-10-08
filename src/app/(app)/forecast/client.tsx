
"use client";

import { useState, useEffect } from "react";
import { getDailyUplift, type DailyUpliftOutput } from "@/ai/flows/daily-uplift.flow";
import { Loader2, Sun, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { useUser, useDoc } from "@/firebase";

export function ForecastClient({ isCardVersion = false }: { isCardVersion?: boolean }) {
  const [uplift, setUplift] = useState<DailyUpliftOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();
  const { user } = useUser();
  
  const userProfileRef = user ? { id: user.uid, path: 'users' } : null;
  const { data: profile } = useDoc(userProfileRef);

  useEffect(() => {
    async function getUplift() {
      setIsLoading(true);
      try {
        const result = await getDailyUplift({ condition: profile?.disease });
        setUplift(result);
      } catch (error) {
        console.error("Error generating daily uplift:", error);
        toast({
          title: "Error",
          description: "Could not fetch your daily uplift. Please try again later.",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    }
    // We run the effect when the profile data is available.
    if (profile) {
        getUplift();
    } else if (!user) {
        // If there's no user, no need to try fetching.
        setIsLoading(false);
    }
    // Dependency array includes profile to refetch if it changes.
  }, [toast, profile, user]);

  if (isLoading) {
    return (
      <div className="flex items-center gap-3 text-muted-foreground">
        <Loader2 className={cn("animate-spin", isCardVersion ? "h-5 w-5" : "h-6 w-6")} />
        <span className={cn(isCardVersion ? "text-sm" : "text-base")}>Finding some good news for you...</span>
      </div>
    );
  }

  if (!uplift) {
    return <p className="text-muted-foreground">Could not load today's uplift.</p>;
  }
  
  const getUpliftIcon = () => {
     // Using a consistent, positive icon.
     return <Sun className={cn("text-amber-500", isCardVersion ? "h-10 w-10" : "h-12 w-12")} />;
  };

  return (
    <div className={cn("flex gap-4 items-center", isCardVersion ? "flex-row" : "flex-col sm:flex-row text-center sm:text-left")}>
      <div className={cn("p-3 bg-accent rounded-lg", isCardVersion ? "" : "mb-4 sm:mb-0")}>
        {getUpliftIcon()}
      </div>
      <div>
        <h3 className={cn("font-bold", isCardVersion ? "text-lg" : "text-2xl font-headline")}>{uplift.title}</h3>
        <p className={cn("text-muted-foreground", isCardVersion ? "text-sm" : "text-base")}>
            {isCardVersion ? uplift.newsSnippet : uplift.advice}
        </p>
      </div>
    </div>
  );
}
