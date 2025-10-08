
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const resources = [
    {
        title: "Understanding Your Diagnosis",
        description: "A comprehensive guide to help you understand the specifics of your cancer type and stage.",
        href: "https://www.cancer.gov/about-cancer/diagnosis-staging",
        category: "Medical Info",
        image: PlaceHolderImages.find(img => img.id === 'resource-diagnosis')
    },
    {
        title: "Eating Well During Treatment",
        description: "Recipes and nutritional advice to manage side effects and maintain strength.",
        href: "https://www.cancer.net/survivorship/healthy-living/eating-well-during-and-after-cancer-treatment",
        category: "Nutrition",
        image: PlaceHolderImages.find(img => img.id === 'resource-nutrition')
    },
    {
        title: "Navigating Financial Assistance",
        description: "Information on programs and resources to help with the cost of cancer care.",
        href: "https://www.cancer.gov/about-cancer/managing-care/financial-emotional-support/financial-toxicity",
        category: "Financial Support",
        image: PlaceHolderImages.find(img => img.id === 'resource-financial')
    },
    {
        title: "Talking to Your Loved Ones",
        description: "Tips for communicating with family and friends about your cancer journey.",
        href: "https://www.cancer.net/coping-with-cancer/talking-with-family-and-friends/talking-about-cancer",
        category: "Emotional Well-being",
        image: PlaceHolderImages.find(img => img.id === 'resource-communication')
    },
     {
        title: "Coping with 'Chemo Brain'",
        description: "Strategies to manage cognitive changes that can occur during and after treatment.",
        href: "https://www.cancer.org/treatment/treatments-and-side-effects/physical-side-effects/chemo-brain.html",
        category: "Side Effects",
        image: PlaceHolderImages.find(img => img.id === 'resource-side-effects')
    },
    {
        title: "Finding a Support Group",
        description: "Connect with others who have similar experiences for shared understanding and encouragement.",
        href: "https://www.cancer.org/treatment/support-programs-and-services/support-groups.html",
        category: "Community",
        image: PlaceHolderImages.find(img => img.id === 'resource-support-group')
    }
]

export default function ResourcesPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8">
      <PageHeader
        title="Resource Library"
        description="A curated collection of articles, guides, and tools to support you."
      />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {resources.map(resource => (
            <Card key={resource.title} className="flex flex-col overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1">
                 {resource.image && (
                    <div className="relative h-40 w-full">
                        <Image
                        src={resource.image.imageUrl}
                        alt={resource.image.description}
                        fill
                        className="object-cover"
                        data-ai-hint={resource.image.imageHint}
                        />
                    </div>
                )}
                <CardHeader>
                    <p className="text-sm font-medium text-primary">{resource.category}</p>
                    <CardTitle className="font-headline text-xl">{resource.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                    <p className="text-muted-foreground">{resource.description}</p>
                </CardContent>
                <CardFooter>
                    <Link href={resource.href} target="_blank" rel="noopener noreferrer" className="flex items-center text-sm font-semibold text-primary hover:underline">
                        Read More <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </CardFooter>
            </Card>
        ))}
      </div>
    </div>
  );
}
