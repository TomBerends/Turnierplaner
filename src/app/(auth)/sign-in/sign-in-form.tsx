'use client';

import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '@/components/ui/input';
import { InteractiveHoverButton } from '@/components/magicui/interactive-hover-button';

const signInFormSchema =
    z.object({
        email: z.string({ required_error: 'Gib deine E-Mail-Adresse ein!' }).trim().email('Ungültige E-Mail-Addresse!'),
        password: z.string({ required_error: 'Gib ein Passwort ein!' }),
    });

interface InputFieldData {
    label: string,
    name: 'email' | 'password',
    type: string,
    placeholder: string,
}

const inputFieldData: InputFieldData[] = [
    {
        label: 'E-Mail:',
        name: 'email',
        type: 'email',
        placeholder: 'z.B.: maxi.musterfrau@gmail.com',
    },
    {
        label: 'Passwort:',
        name: 'password',
        type: 'password',
        placeholder: 'NICHT \'passwort123\'',
    },
];

export function SignInForm() {
    const form = useForm<z.infer<typeof signInFormSchema>>({
            resolver: zodResolver(signInFormSchema),
            defaultValues: {
                email: '',
                password: '',
            },
        },
    );

    const onSubmit = ({}) => {
        console.log(signInFormSchema);
    };

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-2">
                {
                    inputFieldData.map(({ label, name, type, placeholder }) => (
                        <FormField key={name} name={name} control={form.control} render={({ field }) => (
                            <FormItem>
                                <FormLabel className="font-semibold">{label}</FormLabel>
                                <FormControl>
                                    <Input type={type} placeholder={placeholder} {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                    ))
                }
                <div className="w-full pt-4">
                    <InteractiveHoverButton type="submit" className="w-full">Anmelden</InteractiveHoverButton>
                </div>
            </form>
        </Form>
    );
}
