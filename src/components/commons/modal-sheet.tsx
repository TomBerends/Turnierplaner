'use client';

import {
	Sheet,
	SheetContent,
	SheetDescription,
	SheetFooter,
	SheetHeader,
	SheetTitle,
} from '@/components/ui/sheet';
import { ReactNode } from 'react';
import { useRouter } from 'next/navigation';

export function ModalSheet({
	children,
	className,
}: {
	children: ReactNode;
	className?: string;
}) {
	const router = useRouter();

	return (
		<Sheet
			defaultOpen={true}
			onOpenChange={(open) => (!open ? router.back() : undefined)}
		>
			<SheetContent className={className}>{children}</SheetContent>
		</Sheet>
	);
}

export function ModalSheetHeader({
	children,
	className,
}: {
	children: ReactNode;
	className?: string;
}) {
	return <SheetHeader className={className}>{children}</SheetHeader>;
}

export function ModalSheetTitle({
	children,
	className,
}: {
	children: ReactNode;
	className?: string;
}) {
	return <SheetTitle className={className}>{children}</SheetTitle>;
}

export function ModalSheetDescription({
	children,
	className,
}: {
	children: ReactNode;
	className?: string;
}) {
	return (
		<SheetDescription className={className}>{children}</SheetDescription>
	);
}

export function ModalSheetFooter({
	children,
	className,
}: {
	children: ReactNode;
	className?: string;
}) {
	return <SheetFooter className={className}>{children}</SheetFooter>;
}
