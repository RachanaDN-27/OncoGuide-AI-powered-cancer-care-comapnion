
import { PageHeader } from "@/components/page-header";
import { ForecastClient } from "./client";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Lightbulb, Newspaper } from "lucide-react";
import { ForecastChart } from "./chart-client";

export default function ForecastPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8">
      <PageHeader
        title="Daily Uplift &amp; Positive News"
        description="A daily dose of encouragement to brighten your day."
      />
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Today's Good News</CardTitle>
              <CardDescription>
                Here is a little piece of positivity, just for you.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ForecastClient />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Recent Wellness Trends</CardTitle>
               <CardDescription>
                This chart shows your logged mood and energy from the past week.
              </CardDescription>
            </CardHeader>
            <CardContent>
               <ForecastChart />
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-1">
           <Card className="sticky top-20">
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2">
                        <Lightbulb className="text-primary"/>
                        A Moment for Yourself
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground">
                    <div>
                        <h4 className="font-semibold text-foreground">Embrace the Good</h4>
                        <p className="text-sm">Let this little piece of good news be a reminder of the progress and hope that exists in the world. Carry that feeling with you.</p>
                    </div>
                     <div>
                        <h4 className="font-semibold text-foreground">Take a Mindful Minute</h4>
                        <p className="text-sm">Inspired by today's uplift, take 60 seconds to just breathe. Inhale calm, exhale worry. You are here, in this moment.</p>
                    </div>
                     <div>
                        <h4 className="font-semibold text-foreground">Connect with Joy</h4>
                        <p className="text-sm">Do one small thing that brings you joy, whether it's listening to a song, looking out the window, or thinking of a happy memory.</p>
                    </div>
                    <p className="text-xs italic pt-4">Your journey is yours alone, but hope is a shared resource. We hope this adds a little light to your day.</p>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
