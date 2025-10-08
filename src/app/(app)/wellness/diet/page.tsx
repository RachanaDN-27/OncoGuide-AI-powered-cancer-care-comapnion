
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";


const tips = [
    "Incorporate a variety of colorful fruits and vegetables.",
    "Choose whole grains like quinoa, brown rice, and oats.",
    "Opt for lean protein sources such as fish, chicken, beans, and lentils.",
    "Include healthy fats from avocados, nuts, seeds, and olive oil.",
    "Stay hydrated by drinking plenty of water throughout the day.",
    "Limit processed foods, sugary drinks, and red meat."
]

const dietImage = PlaceHolderImages.find((img) => img.id === "wellness-diet");

export default function DietPage() {
  return (
    <div className="space-y-8">
       {dietImage && (
        <div className="relative h-64 w-full">
            <Image
                src={dietImage.imageUrl}
                alt={dietImage.description}
                fill
                className="object-cover"
                data-ai-hint={dietImage.imageHint}
            />
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-4">
                <div className="text-center text-white">
                     <PageHeader
                        title="Diet & Nutrition"
                        description="Fueling your body during and after treatment."
                        className="text-shadow-lg"
                    />
                </div>
            </div>
        </div>
      )}
      <div className="p-4 sm:p-6 lg:p-8">
        <Card className="max-w-4xl mx-auto">
            <CardHeader>
                <CardTitle className="font-headline">Anti-Inflammatory Meal Plan Tips</CardTitle>
            </CardHeader>
            <CardContent>
                <ul className="space-y-4">
                    {tips.map(tip => (
                        <li key={tip} className="flex items-start gap-3">
                            <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                            <p>{tip}</p>
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}

    