import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { SignInForm } from '@/app/(auth)/sign-in/sign-in-form';
import { Separator } from '@/components/ui/separator';
import { AnimatedLink } from '@/components/commons/animated-link';

export default function SignInPage() {
    return (
        <Card variant="fancy">
            <CardHeader className="items-center">
                <CardTitle>Wir freuen uns dich zu sehen!</CardTitle>
                <CardDescription>
                    <span>Wir kennen uns noch nicht? Dann </span>
                    <AnimatedLink href="/sign-up">registriere</AnimatedLink>
                    <span> dich doch direkt jetzt.</span>
                </CardDescription>
                <Separator className="bg-emerald-400" />
            </CardHeader>
            <CardContent>
                <SignInForm />
            </CardContent>
        </Card>
    );
}
