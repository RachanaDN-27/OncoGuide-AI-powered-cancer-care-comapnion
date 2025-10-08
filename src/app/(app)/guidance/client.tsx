
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, Sparkles, AlertTriangle } from "lucide-react";
import {
  personalizedGuidance,
  type PersonalizedGuidanceOutput,
} from "@/ai/flows/personalized-guidance.flow";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const guidanceSchema = z.object({
  patientProfile: z
    .string()
    .min(50, "Please provide a more detailed patient profile."),
  currentStatus: z.string().min(20, "Please describe your current status."),
});

type GuidanceFormValues = z.infer<typeof guidanceSchema>;

export function GuidanceClient() {
  const [guidance, setGuidance] = useState<PersonalizedGuidanceOutput | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<GuidanceFormValues>({
    resolver: zodResolver(guidanceSchema),
    defaultValues: {
      patientProfile: "",
      currentStatus: "",
    },
  });

  async function onSubmit(data: GuidanceFormValues) {
    setIsLoading(true);
    setGuidance(null);
    try {
      const result = await personalizedGuidance(data);
      setGuidance(result);
    } catch (error) {
      console.error("Error generating guidance:", error);
      toast({
        title: "Error",
        description:
          "Failed to generate guidance. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Your Information</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="patientProfile"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Patient Profile</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 55-year-old male diagnosed with Stage II prostate cancer. Currently undergoing hormone therapy. Non-smoker, exercises moderately. Looking for diet and lifestyle advice."
                        rows={6}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="currentStatus"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Current Status</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., Experiencing fatigue and occasional hot flashes. Feeling anxious about treatment side effects."
                        rows={4}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Generate Guidance
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      <div className="space-y-6">
        <h2 className="font-headline text-2xl font-bold">
          Your Personalized Plan
        </h2>
        {isLoading && (
          <div className="space-y-4">
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
          </div>
        )}
        {guidance ? (
          <div className="space-y-4 animate-in fade-in-50 duration-500">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Lifestyle Guidance</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="whitespace-pre-wrap">{guidance.lifestyleGuidance}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Treatment Guidance</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="whitespace-pre-wrap">{guidance.treatmentGuidance}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Recovery Guidance</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="whitespace-pre-wrap">{guidance.recoveryGuidance}</p>
              </CardContent>
            </Card>
             <Card>
              <CardHeader>
                <CardTitle className="font-headline">Emotional Support</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="whitespace-pre-wrap">{guidance.emotionalSupport}</p>
              </CardContent>
            </Card>
          </div>
        ) : (
          !isLoading && (
            <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-lg h-full">
              <Sparkles className="h-12 w-12 text-muted-foreground" />
              <p className="mt-4 text-muted-foreground">
                Your guidance will appear here once generated.
              </p>
            </div>
          )
        )}
      </div>
    </div>
  );
}
