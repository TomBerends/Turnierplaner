'use client';

import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from '@/components/ui/dialog';
import { ReactNode } from 'react';
import { useRouter } from 'next/navigation';

export function Modal({
	children,
	className,
}: {
	children: ReactNode;
	className?: string;
}) {
	const router = useRouter();

	return (
		<Dialog
			defaultOpen={true}
			onOpenChange={(open) => (!open ? router.back() : undefined)}
		>
			<DialogContent className={className}>{children}</DialogContent>
		</Dialog>
	);
}

export function ModalHeader({
	children,
	className,
}: {
	children: ReactNode;
	className?: string;
}) {
	return <DialogHeader className={className}>{children}</DialogHeader>;
}

export function ModalTitle({
	children,
	className,
}: {
	children: ReactNode;
	className?: string;
}) {
	return <DialogTitle className={className}>{children}</DialogTitle>;
}

export function ModalDescription({
	children,
	className,
}: {
	children: ReactNode;
	className?: string;
}) {
	return (
		<DialogDescription className={className}>{children}</DialogDescription>
	);
}

export function ModalFooter({
	children,
	className,
}: {
	children: ReactNode;
	className?: string;
}) {
	return <DialogFooter className={className}>{children}</DialogFooter>;
}
