
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LifeBuoy, Users, AlertTriangle, Phone, MessageSquare } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import Link from "next/link";

const supportContacts = [
    {
        name: "Rachana",
        designation: "Mental Support Team Lead",
        number: "7022902296"
    },
    {
        name: "Lakshmi KR",
        designation: "Peer Counselor",
        number: "7975950934"
    }
]

export default function SupportPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8 space-y-8 max-w-4xl mx-auto">
            <PageHeader
                title="Support Hub"
                description="Connect with people who can help you navigate the emotional challenges of your journey."
            />

            <Card className="overflow-hidden">
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-3"><LifeBuoy className="text-primary"/>Connect with a Professional</CardTitle>
                    <CardDescription>Schedule a one-on-one session with a licensed therapist or counselor specializing in oncology.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {supportContacts.map(contact => (
                        <div key={contact.name} className="flex items-center justify-between p-4 rounded-lg bg-muted">
                            <div className="flex items-center gap-4">
                                <Avatar>
                                    <AvatarFallback>{contact.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-semibold">{contact.name}</p>
                                    <p className="text-sm text-muted-foreground">{contact.designation}</p>
                                </div>
                            </div>
                            <Button asChild>
                                <Link href={`tel:${contact.number}`}>
                                    <Phone className="mr-2 h-4 w-4"/> Call Now
                                </Link>
                            </Button>
                        </div>
                    ))}
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-3"><Users className="text-primary"/>Join a Peer Support Group</CardTitle>
                    <CardDescription>Participate in guided group sessions to share experiences and find support from others on a similar journey.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="p-4 rounded-lg bg-muted flex justify-between items-center">
                        <div>
                            <p className="font-semibold">Living with Breast Cancer</p>
                            <p className="text-sm text-muted-foreground">Mondays @ 6 PM</p>
                        </div>
                        <Button variant="outline" size="sm">Join Group</Button>
                    </div>
                     <div className="p-4 rounded-lg bg-muted flex justify-between items-center">
                        <div>
                            <p className="font-semibold">Caregiver Circle</p>
                            <p className="text-sm text-muted-foreground">Tuesdays @ 7 PM</p>
                        </div>
                        <Button variant="outline" size="sm">Join Group</Button>
                    </div>
                </CardContent>
                 <CardContent>
                    <Button variant="ghost" className="w-full">View All Groups</Button>
                </CardContent>
            </Card>

            <Card className="border-destructive">
                 <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-3"><AlertTriangle className="text-destructive"/>24/7 Crisis Support</CardTitle>
                    <CardDescription>If you are in crisis or need immediate support, please reach out to our live helpline.</CardDescription>
                </CardHeader>
                <CardContent>
                     <Button asChild variant="destructive" className="w-full">
                        <Link href="/support/agent-chat">
                           <MessageSquare className="mr-2 h-4 w-4"/> Message Helpline
                        </Link>
                    </Button>
                    <p className="text-xs text-center mt-2 text-muted-foreground">Connect instantly with our live support team.</p>
                </CardContent>
            </Card>
        </div>
    );
}
