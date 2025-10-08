
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const exercises = [
    { name: "Gentle Yoga", description: "Focus on slow, controlled movements and deep breathing. Helps with flexibility and stress relief." },
    { name: "Walking", description: "A low-impact cardio exercise that can be adjusted to your energy levels. Aim for 15-30 minutes." },
    { name: "Stretching", description: "Improves flexibility and can alleviate muscle stiffness. Focus on major muscle groups." },
    { name: "Bodyweight Squats", description: "Helps maintain lower body strength. Use a chair for support if needed." },
]

const exerciseImage = PlaceHolderImages.find((img) => img.id === "wellness-exercise");

export default function ExercisePage() {
  return (
    <div className="space-y-8">
       {exerciseImage && (
        <div className="relative h-64 w-full">
            <Image
                src={exerciseImage.imageUrl}
                alt={exerciseImage.description}
                fill
                className="object-cover"
                data-ai-hint={exerciseImage.imageHint}
            />
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-4">
                <div className="text-center text-white">
                     <PageHeader
                        title="Exercise & Fitness"
                        description="Gentle movements to support your strength and well-being."
                        className="text-shadow-lg"
                    />
                </div>
            </div>
        </div>
      )}
       <div className="p-4 sm:p-6 lg:p-8 grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {exercises.map(exercise => (
            <Card key={exercise.name}>
                <CardHeader className="flex flex-row items-center gap-4">
                    <div className="p-2 bg-accent rounded-full">
                        <Zap className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="font-headline text-xl">{exercise.name}</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">{exercise.description}</p>
                </CardContent>
            </Card>
        ))}
       </div>
    </div>
  );
}

    