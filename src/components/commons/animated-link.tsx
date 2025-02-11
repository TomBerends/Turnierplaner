import { cva, type VariantProps } from 'class-variance-authority';
import React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cn } from '@/lib/utils';

const animatedLinkVariants = cva(
    'relative transition-all ease-in-out before:transition-[width] before:ease-in-out before:absolute before:origin-center before:h-[1px] before:w-0 hover:before:w-[50%] before:bottom-0 before:left-[50%] after:transition-[width] after:ease-in-out after:absolute after:origin-center after:h-[1px] after:w-0 hover:after:w-[50%] after:bottom-0 after:right-[50%]',
    {
        variants: {
            colorVariant: {
                primary: 'text-emerald-400 before:bg-emerald-400 after:bg-emerald-400',
                accent: 'text-sky-400 before:bg-sky-400 after:bg-sky-400',
            },
            duration: {
                short: 'before:duration-300 after:duration-300',
                medium: 'before:duration-500 after:duration-500',
                long: 'before:duration-700 after:duration-700',
            },
        },
        defaultVariants: {
            colorVariant: 'primary',
            duration: 'short',
        },
    },
);

export interface AnimatedLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement>, VariantProps<typeof animatedLinkVariants> {
    asChild?: boolean | undefined,
}

const AnimatedLink = React.forwardRef<HTMLAnchorElement, AnimatedLinkProps>(
    ({ className, colorVariant, duration, asChild = false, ...props }, ref) => {
        const Component = asChild ? Slot : 'a';
        return (
            <Component className={cn(animatedLinkVariants({ colorVariant, duration, className }))}
                       ref={ref} {...props} />
        );
    },
);
AnimatedLink.displayName = 'AnimatedLink';

export { AnimatedLink, animatedLinkVariants };
