import {
	Modal,
	ModalDescription,
	ModalHeader,
	ModalTitle,
} from '@/components/commons/modal';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

interface WinnerPopupProps {
	winner: string;
	isOpen: boolean;
	onClose: () => void;
}

export function WinnerPopup({ winner, isOpen, onClose }: WinnerPopupProps) {
	if (!isOpen) return null;

	return (
		<Modal className="w-[700px] mx-auto mt-10">
			<ModalHeader>
				<ModalTitle>Turniergewinner</ModalTitle>
				<ModalDescription>
					<span className="text-black text-lg">
						🎉 Herzlichen Glückwunsch! <b>{winner}</b> hat das
						Turnier gewonnen.
					</span>
					<Separator className="my-4" />
				</ModalDescription>
			</ModalHeader>
			<div className="flex justify-center">
				<Button onClick={onClose} className="w-1/2">
					Schließen
				</Button>
			</div>
		</Modal>
	);
}
