
"use client";
import { useState } from "react";
import { PageHeader } from "@/components/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from "@/components/ui/chart";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { Pill, Smile, Bot, Loader2, AlertTriangle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { personalizedGuidance } from "@/ai/flows/personalized-guidance.flow";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useDoc } from "@/firebase/firestore/use-doc";
import { useUser } from "@/firebase";

const medicationSchedule = [
  {
    medication: "Letrozole",
    dosage: "2.5 mg",
    time: "8:00 AM",
    status: "Taken",
  },
  {
    medication: "Calcium + Vit D",
    dosage: "500 mg",
    time: "8:00 AM",
    status: "Taken",
  },
  {
    medication: "Ibuprofen",
    dosage: "400 mg",
    time: "1:00 PM",
    status: "Upcoming",
  },
  {
    medication: "Melatonin",
    dosage: "3 mg",
    time: "10:00 PM",
    status: "Upcoming",
  },
];

const chartData = [
  { date: "May 1", mood: 7, energy: 5 },
  { date: "May 2", mood: 6, energy: 6 },
  { date: "May 3", mood: 8, energy: 7 },
  { date: "May 4", mood: 5, energy: 4 },
  { date: "May 5", mood: 7, energy: 6 },
  { date: "May 6", mood: 8, energy: 8 },
  { date: "May 7", mood: 7, energy: 7 },
];

const chartConfig = {
  mood: {
    label: "Mood",
    color: "hsl(var(--chart-1))",
  },
  energy: {
    label: "Energy Level",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig;

export default function TrackerPage() {
  const [symptom, setSymptom] = useState("");
  const [analysis, setAnalysis] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const { toast } = useToast();
  const { user } = useUser();
  const mockProfileRef = user ? { id: user.uid } : null;
  const { data: profile } = useDoc(mockProfileRef);

  const handleAnalyze = async () => {
    if (!symptom) {
      toast({
        title: "Symptom required",
        description: "Please enter a symptom to analyze.",
        variant: "destructive",
      });
      return;
    }
    if (!profile) {
      toast({
        title: "Profile required",
        description: "Please complete your profile before using this feature.",
        variant: "destructive",
      });
      return;
    }

    setIsAnalyzing(true);
    setAnalysis("");
    try {
      const patientProfile = `Age: ${profile.age}, Disease: ${profile.disease}, Symptoms: ${profile.symptoms}`;
      const currentStatus = "Currently tracking wellness metrics.";
      const result = await personalizedGuidance({
        patientProfile,
        currentStatus,
        symptomAnalysis: symptom,
      });
      setAnalysis(result.symptomAnalysisResult || "Could not analyze symptom.");
    } catch (error) {
      console.error("Error analyzing symptom:", error);
      toast({
        title: "Analysis Failed",
        description: "An error occurred while analyzing the symptom.",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8">
      <PageHeader
        title="Treatment Tracker"
        description="Stay on top of your medication and monitor your well-being."
      />

      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
             <div className="flex items-center gap-4">
               <div className="p-2 rounded-full bg-accent text-primary">
                 <Pill className="h-6 w-6" />
                </div>
                <div>
                    <CardTitle className="font-headline">Today's Medication</CardTitle>
                    <CardDescription>
                    Your schedule for {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}.
                    </CardDescription>
                </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Medication</TableHead>
                  <TableHead>Dosage</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead className="text-right">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {medicationSchedule.map((med) => (
                  <TableRow key={med.medication}>
                    <TableCell className="font-medium">
                      {med.medication}
                    </TableCell>
                    <TableCell>{med.dosage}</TableCell>
                    <TableCell>{med.time}</TableCell>
                    <TableCell className="text-right">
                      <Badge
                        variant={
                          med.status === "Taken" ? "secondary" : "default"
                        }
                         className={med.status === "Taken" ? "bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300" : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300"}
                      >
                        {med.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
               <div className="p-2 rounded-full bg-accent text-primary">
                 <Smile className="h-6 w-6" />
                </div>
                <div>
                    <CardTitle className="font-headline">Weekly Wellness Log</CardTitle>
                    <CardDescription>
                    Your mood and energy levels. Scale: 1 (low) to 10 (high).
                    </CardDescription>
                </div>
            </div>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
              <BarChart accessibilityLayer data={chartData}>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="date"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                />
                <YAxis domain={[0, 10]} />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent />}
                />
                <Bar dataKey="mood" fill="var(--color-mood)" radius={4} />
                <Bar dataKey="energy" fill="var(--color-energy)" radius={4} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

       <Card className="border-primary/50">
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="p-2 rounded-full bg-accent text-primary">
              <Bot className="h-6 w-6" />
            </div>
            <div>
              <CardTitle className="font-headline">AI Symptom Analysis</CardTitle>
              <CardDescription>
                Experiencing something new? Get AI-powered insights.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              value={symptom}
              onChange={(e) => setSymptom(e.target.value)}
              placeholder="e.g., 'persistent headache' or 'skin rash'"
              disabled={isAnalyzing}
            />
            <Button onClick={handleAnalyze} disabled={isAnalyzing}>
              {isAnalyzing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Analyze
            </Button>
          </div>
          {isAnalyzing && (
             <div className="p-4 rounded-lg bg-muted flex items-center gap-2 shadow-sm">
                <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                <span className="text-sm text-muted-foreground">AI is analyzing your symptom...</span>
             </div>
          )}
          {analysis && (
            <div className="space-y-4 pt-2">
               <p className="whitespace-pre-wrap">{analysis}</p>
                <Alert variant="destructive">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertTitle>Disclaimer</AlertTitle>
                  <AlertDescription>
                    This is an AI-generated analysis and not a medical diagnosis. Please consult a healthcare professional for any medical concerns.
                  </AlertDescription>
                </Alert>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
