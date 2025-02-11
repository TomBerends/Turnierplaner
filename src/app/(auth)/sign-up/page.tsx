import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { SignUpForm } from '@/app/(auth)/sign-up/sign-up-form';
import { Separator } from '@/components/ui/separator';
import { AnimatedLink } from '@/components/commons/animated-link';

export default function SignUpPage() {
    return (
        <Card variant="fancy">
            <CardHeader className="items-center">
                <CardTitle>Wir freuen uns dich zu sehen!</CardTitle>
                <CardDescription>
                    <span>Wir kennen uns schon? Dann kannst du dich </span>
                    <AnimatedLink href="/sign-in">hier anmelden</AnimatedLink>
                    <span>.</span>
                </CardDescription>
                <Separator className="bg-emerald-400" />
            </CardHeader>
            <CardContent>
                <SignUpForm />
            </CardContent>
        </Card>
    );
}
