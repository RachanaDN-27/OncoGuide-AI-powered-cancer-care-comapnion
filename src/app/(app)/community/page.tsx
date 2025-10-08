
import Image from "next/image";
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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { MessageSquare, ThumbsUp, Calendar, ShieldCheck } from "lucide-react";

const bannerImage = PlaceHolderImages.find((img) => img.id === "community-banner");
const avatar2 = PlaceHolderImages.find((img) => img.id === "user-avatar-2");
const avatar3 = PlaceHolderImages.find((img) => img.id === "user-avatar-3");

const posts = [
  {
    author: "Jane D., Survivor",
    time: "2 hours ago",
    title: "Feeling grateful today after my 6-month checkup!",
    content:
      "Just wanted to share some positive news! All my scans came back clear. It's been a long road, but moments like these make it all worth it. For anyone struggling right now, keep fighting. There is light at the end of the tunnel.",
    likes: 128,
    comments: 23,
  },
  {
    author: "Mark S., Caregiver",
    avatar: avatar2,
    time: "8 hours ago",
    title: "Any tips for managing chemo-related nausea?",
    content:
      "My wife is starting her second round of chemo next week, and the nausea was really tough last time. Has anyone found any foods or remedies that helped them? We're open to any suggestions. Thank you all.",
    likes: 42,
    comments: 57,
  },
  {
    author: "Dr. Emily Carter, Oncologist",
    avatar: avatar3,
    time: "1 day ago",
    title: "AMA: Ask Me Anything about Clinical Trials",
    content:
      "Hello everyone, I'm an oncologist specializing in new cancer therapies. I'm hosting an 'Ask Me Anything' session to demystify clinical trials. Feel free to ask questions about eligibility, process, risks, and benefits.",
    likes: 215,
    comments: 98,
  },
];

export default function CommunityPage() {
  return (
    <div className="space-y-8">
      <div className="relative h-64 w-full">
        {bannerImage && (
          <Image
            src={bannerImage.imageUrl}
            alt={bannerImage.description}
            fill
            className="object-cover"
            data-ai-hint={bannerImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-4">
          <div className="text-center text-white">
            <h1 className="font-headline text-5xl font-bold">Find Your Strength in Community</h1>
            <p className="mt-2 text-xl max-w-2xl">Connect with patients, caregivers, and survivors who understand what you're going through.</p>
          </div>
        </div>
      </div>
      <div className="p-4 sm:p-6 lg:p-8 space-y-8 max-w-4xl mx-auto">
        <div className="flex justify-between items-center">
            <h2 className="font-headline text-3xl font-bold">Recent Discussions</h2>
            <Button>Start a New Discussion</Button>
        </div>

        <div className="space-y-6">
          {posts.map((post: any) => (
            <Card key={post.title}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Avatar>
                    {post.avatar && <AvatarImage src={post.avatar.imageUrl} alt={post.author} data-ai-hint={post.avatar.imageHint} />}
                    <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{post.author}</p>
                    <p className="text-xs text-muted-foreground">{post.time}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <h3 className="font-headline text-xl font-semibold mb-2">{post.title}</h3>
                <p className="text-muted-foreground">{post.content}</p>
              </CardContent>
              <CardFooter className="flex gap-4">
                <Button variant="ghost" size="sm" className="flex items-center gap-2 text-muted-foreground">
                    <ThumbsUp className="h-4 w-4" /> {post.likes}
                </Button>
                <Button variant="ghost" size="sm" className="flex items-center gap-2 text-muted-foreground">
                    <MessageSquare className="h-4 w-4" /> {post.comments} Comments
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8 pt-8">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2">
                        <ShieldCheck className="text-primary"/>
                        Community Guidelines
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="list-decimal list-inside space-y-2 text-muted-foreground">
                        <li>Be respectful and supportive.</li>
                        <li>No medical advice; share personal experiences only.</li>
                        <li>Protect your privacy and the privacy of others.</li>
                        <li>Report any inappropriate content.</li>
                    </ul>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2">
                       <Calendar className="text-primary"/>
                        Upcoming Events
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-3">
                        <div>
                            <p className="font-semibold">Virtual Yoga Session</p>
                            <p className="text-sm text-muted-foreground">Tomorrow at 10 AM</p>
                        </div>
                        <div>
                            <p className="font-semibold">Caregiver Meetup</p>
                            <p className="text-sm text-muted-foreground">Friday at 7 PM</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
