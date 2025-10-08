
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const dietImage = PlaceHolderImages.find((img) => img.id === "wellness-diet");
const exerciseImage = PlaceHolderImages.find((img) => img.id === "wellness-exercise");
const mentalHealthImage = PlaceHolderImages.find((img) => img.id === "wellness-mental-health");

const wellnessPlans = [
  {
    category: "Diet & Nutrition",
    title: "Anti-Inflammatory Meal Plan",
    description: "Focus on whole foods, rich in antioxidants and healthy fats. This week, try incorporating salmon, turmeric, and leafy greens into your meals.",
    image: dietImage,
    href: "/wellness/diet"
  },
  {
    category: "Exercise & Fitness",
    title: "Gentle Strength & Yoga",
    description: "Low-impact exercises to maintain muscle mass and flexibility. Today's focus: 20 minutes of gentle yoga and a 15-minute walk.",
    image: exerciseImage,
    href: "/wellness/exercise"
  },
  {
    category: "Mental & Emotional Health",
    title: "Mindfulness & Gratitude",
    description: "Practice mindfulness to reduce stress and improve your mood. Try a 10-minute guided meditation and write down three things you are grateful for.",
    image: mentalHealthImage,
    href: "/wellness/mental-health"
  },
];

export default function WellnessPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8">
      <PageHeader
        title="Your Wellness Planner"
        description="Holistic suggestions for your body and mind, tailored to support you during treatment."
      />
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {wellnessPlans.map((plan) => (
          <Card key={plan.title} className="overflow-hidden flex flex-col">
            {plan.image && (
              <div className="relative h-48 w-full">
                <Image
                  src={plan.image.imageUrl}
                  alt={plan.image.description}
                  fill
                  className="object-cover"
                  data-ai-hint={plan.image.imageHint}
                />
              </div>
            )}
            <CardHeader>
              <p className="text-sm font-medium text-primary">{plan.category}</p>
              <CardTitle className="font-headline text-2xl">{plan.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <p>{plan.description}</p>
            </CardContent>
            <CardFooter>
              <Button asChild variant="outline" className="w-full">
                <Link href={plan.href}>
                  View Details <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
