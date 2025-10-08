
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  HeartPulse,
  Hospital,
  LayoutGrid,
  MessageSquareHeart,
  Sparkles,
  Users,
  BookOpenCheck,
  LifeBuoy,
  Sun,
  Banknote,
} from "lucide-react";
import { PageHeader } from "@/components/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ForecastClient } from "../forecast/client";

const featureCards = [
  {
    title: "Personalized Guidance",
    description: "AI-powered advice for your journey.",
    href: "/guidance",
    icon: <Sparkles className="h-8 w-8 text-primary" />,
  },
  {
    title: "Treatment Tracker",
    description: "Manage medications and symptoms.",
    href: "/tracker",
    icon: <Activity className="h-8 w-8 text-primary" />,
  },
  {
    title: "Wellness Planner",
    description: "Diet, exercise, and mental health.",
    href: "/wellness",
    icon: <HeartPulse className="h-8 w-8 text-primary" />,
  },
  {
    title: "Financial Assistance",
    description: "Manage treatment costs effectively.",
    href: "/financial-aid",
    icon: <Banknote className="h-8 w-8 text-primary" />,
  },
  {
    title: "Community Support",
    description: "Connect with others who understand.",
    href: "/community",
    icon: <Users className="h-8 w-8 text-primary" />,
  },
  {
    title: "Emotional Support",
    description: "Chat with our supportive AI.",
    href: "/chat",
    icon: <MessageSquareHeart className="h-8 w-8 text-primary" />,
  },
  {
    title: "Resource Library",
    description: "Curated guides and tools for you.",
    href: "/resources",
    icon: <BookOpenCheck className="h-8 w-8 text-primary" />,
  },
  {
    title: "Support Hub",
    description: "Counseling and peer groups.",
    href: "/support",
    icon: <LifeBuoy className="h-8 w-8 text-primary" />,
  },
  {
    title: "Hospital Locator",
    description: "Find top treatment centers.",
    href: "/hospitals",
    icon: <Hospital className="h-8 w-8 text-primary" />,
  }
];

export default function DashboardPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8">
      <PageHeader
        title="Welcome Back"
        description="Here's your overview for today. Stay strong, you're not alone."
      />

      <div className="space-y-8">
        <Card className="bg-gradient-to-br from-primary/10 via-background to-background border-primary/20">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-3 text-2xl">
              <Sun className="h-6 w-6 text-yellow-500" />
              Daily Uplift &amp; Positive News
            </CardTitle>
            <CardDescription>A daily dose of hope and encouragement, powered by AI.</CardDescription>
          </CardHeader>
          <CardContent>
            <ForecastClient isCardVersion={true} />
            <Button asChild variant="ghost" className="mt-4 w-full sm:w-auto text-primary hover:text-primary">
               <Link href="/forecast">
                Read More <ArrowRight className="ml-2 h-4 w-4" />
               </Link>
            </Button>
          </CardContent>
        </Card>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featureCards.map((card) => (
            <Card
              key={card.title}
              className="group flex flex-col justify-between transition-all hover:shadow-xl hover:-translate-y-1"
            >
              <CardHeader className="flex-row items-start gap-4 space-y-0">
                  <div className="p-3 rounded-full bg-primary/10 dark:bg-primary/20 transition-colors group-hover:bg-primary/20">
                    {card.icon}
                  </div>
                  <div className="space-y-1">
                    <CardTitle className="font-headline text-xl">{card.title}</CardTitle>
                    <CardDescription>{card.description}</CardDescription>
                  </div>
              </CardHeader>
              <CardContent>
                <Button asChild variant="link" className="p-0 text-sm font-semibold">
                  <Link href={card.href}>
                    Explore Now <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
