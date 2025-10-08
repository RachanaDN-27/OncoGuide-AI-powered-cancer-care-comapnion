
"use client";

import React from 'react';
import Image from 'next/image';
import { PageHeader } from "@/components/page-header";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, MapPin, LocateFixed } from "lucide-react";
import { Skeleton } from '@/components/ui/skeleton';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type Hospital = {
    id: string;
    name: string;
    address: string;
    rating: number;
    services: string[];
    cost: string;
    successRate: string;
    image: typeof PlaceHolderImages[0] | undefined;
    distance: string;
}

const hospitalData: Hospital[] = [
  {
    id: 'hospital-1',
    name: "HCG Cancer Centre",
    address: "Sampangi Ramaswamy Temple Road, Bengaluru",
    rating: 4.9,
    services: ["Chemotherapy", "Radiation", "Surgical Oncology", "Clinical Trials"],
    cost: "$$$",
    successRate: "92%",
    image: PlaceHolderImages.find((img) => img.id === 'hospital-1'),
    distance: "10.3 km",
  },
  {
    id: 'hospital-2',
    name: "Kidwai Memorial Institute of Oncology",
    address: "Dr. M.H. Marigowda Road, Bengaluru",
    rating: 4.8,
    services: ["Integrative Medicine", "Support Groups", "Palliative Care", "Research"],
    cost: "$",
    successRate: "88%",
    image: PlaceHolderImages.find((img) => img.id === 'hospital-2'),
    distance: "15.2 km",
  },
  {
    id: 'hospital-3',
    name: "Manipal Hospital",
    address: "Old Airport Road, Bengaluru",
    rating: 4.7,
    services: ["Medical Oncology", "Radiation", "Hematology", "Robotic Surgery"],
    cost: "$$$$",
    successRate: "90%",
    image: PlaceHolderImages.find((img) => img.id === 'hospital-3'),
    distance: "8.5 km",
  },
  {
    id: 'hospital-4',
    name: "Cytecare Cancer Hospitals",
    address: "Venkatala, Yelahanka, Bengaluru",
    rating: 4.9,
    services: ["Immunotherapy", "Targeted Therapy", "Genomic Testing", "Pain Management"],
    cost: "$$$$",
    successRate: "95%",
    image: PlaceHolderImages.find((img) => img.id === 'hospital-4'),
    distance: "22.1 km",
  },
];

export default function HospitalsPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8">
      <PageHeader
        title="Hospital Locator"
        description="Find and compare top-rated cancer treatment centers in Bengaluru."
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {hospitalData.map((hospital) => (
            <Card key={hospital.id} className="overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1 flex flex-col">
              {hospital.image ? (
                <div className="relative h-48 w-full">
                  <Image
                      src={hospital.image.imageUrl}
                      alt={hospital.image.description}
                      fill
                      className="object-cover"
                      data-ai-hint={hospital.image.imageHint}
                  />
                  <Badge className="absolute top-2 right-2 flex items-center gap-1.5 border-primary/50 bg-secondary/80 text-secondary-foreground backdrop-blur-sm" variant="secondary">
                      <LocateFixed className="h-3 w-3 text-primary"/>
                      {hospital.distance}
                  </Badge>
                </div>
              ) : <Skeleton className="h-48 w-full" />}
              <CardContent className="p-4 space-y-4 flex-grow flex flex-col">
                <div className="flex-grow">
                  <h3 className="font-headline text-xl font-bold">{hospital.name}</h3>
                  <div className="flex items-center text-sm text-muted-foreground mt-1">
                      <MapPin className="h-4 w-4 mr-1.5 flex-shrink-0" />
                      <span>{hospital.address}</span>
                  </div>
                   <Badge className="flex items-center text-sm font-bold mt-2 bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300 w-fit" variant="secondary">
                       <Star className="h-4 w-4 mr-1.5 fill-amber-400 text-amber-500" />
                      <span>Success Rate: {hospital.successRate}</span>
                  </Badge>
                </div>
                
                <div className="pt-2">
                    <h4 className="text-sm font-semibold text-muted-foreground">Key Services:</h4>
                    <div className="flex flex-wrap gap-2 mt-2">
                    {hospital.services.slice(0,4).map((service) => (
                        <Badge key={service} variant="secondary" className="font-normal">{service}</Badge>
                    ))}
                    </div>
                </div>
              </CardContent>
            </Card>
        ))}
      </div>
    </div>
  );
}
