
'use client';

import Link from 'next/link';
import { Ribbon, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/firebase/provider';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

function GoogleIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" {...props}>
      <title>Google</title>
      <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.85 3.18-1.73 4.1-1.05 1.05-2.86 2.25-5.12 2.25-6.16 0-11.17-5.01-11.17-11.17S6.32 1.25 12.48 1.25c3.5 0 5.62 1.38 6.92 2.5l-2.75 2.75c-.94-.88-2.3-1.5-4.17-1.5-5.02 0-9.12 4.1-9.12 9.12s4.1 9.12 9.12 9.12c5.8 0 8.32-4.06 8.64-6.25h-8.64v-3.28z" />
    </svg>
  );
}

export default function LoginPage() {
    const { signInWithGoogle, loading } = useAuth();
    const { toast } = useToast();
    const router = useRouter();

    const handleGoogleSignIn = async () => {
        if (!signInWithGoogle) return;
        try {
            await signInWithGoogle();
            toast({
                title: 'Login Successful',
                description: "Welcome back!",
            });
            router.push('/dashboard');
        } catch (error) {
            console.error("Sign-In Error:", error);
            toast({
                title: 'Login Failed',
                description: 'Could not sign you in. Please try again.',
                variant: 'destructive',
            });
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-background p-4">
        <Card className="mx-auto max-w-sm w-full shadow-2xl">
            <CardHeader className="space-y-3 text-center">
            <div className="inline-block p-3 bg-primary rounded-full mx-auto shadow-lg">
                <Ribbon className="h-8 w-8 text-primary-foreground" />
            </div>
            <CardTitle className="font-headline text-3xl font-bold">Welcome to OncoGuide</CardTitle>
            <CardDescription className="text-lg">Your personal AI cancer companion</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <p className="text-center text-sm text-muted-foreground">Sign in to continue to your dashboard</p>
                <Button variant="outline" className="w-full h-12 text-base" onClick={handleGoogleSignIn} disabled={loading}>
                {loading ? (
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                ) : (
                    <GoogleIcon className="mr-3 h-5 w-5" />
                )}
                Sign in with Google
                </Button>
            <div className="mt-4 text-center text-xs text-muted-foreground">
                By signing in, you agree to our{' '}
                <Link href="#" className="underline" prefetch={false}>
                Terms of Service
                </Link>
            </div>
            </CardContent>
        </Card>
        </div>
    );
}
