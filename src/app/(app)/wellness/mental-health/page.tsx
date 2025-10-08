
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BrainCircuit } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const practices = [
    { title: "10-Minute Guided Meditation", description: "Use a guided meditation app or recording to calm your mind and reduce anxiety. Focus on your breath." },
    { title: "Gratitude Journaling", description: "Each day, write down three things you are grateful for. This practice helps shift focus to positive aspects of life." },
    { title: "Deep Breathing Exercises", description: "Practice diaphragmatic breathing for 5 minutes. Inhale slowly through your nose, let your belly rise, and exhale slowly through your mouth." },
    { title: "Mindful Observation", description: "Spend a few minutes observing an object around you. Notice its color, texture, and shape. This grounds you in the present moment." },
]

const mentalHealthImage = PlaceHolderImages.find((img) => img.id === "wellness-mental-health");

export default function MentalHealthPage() {
  return (
     <div className="space-y-8">
       {mentalHealthImage && (
        <div className="relative h-64 w-full">
            <Image
                src={mentalHealthImage.imageUrl}
                alt={mentalHealthImage.description}
                fill
                className="object-cover"
                data-ai-hint={mentalHealthImage.imageHint}
            />
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-4">
                <div className="text-center text-white">
                     <PageHeader
                        title="Mental & Emotional Health"
                        description="Nurturing your mind and spirit."
                        className="text-shadow-lg"
                    />
                </div>
            </div>
        </div>
      )}
        <div className="p-4 sm:p-6 lg:p-8 grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {practices.map(item => (
            <Card key={item.title}>
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-3"><BrainCircuit className="h-6 w-6 text-primary"/>{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">{item.description}</p>
                </CardContent>
            </Card>
        ))}
       </div>
    </div>
  );
}

    