import { Button } from '@/components/ui/button';
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

interface WinnerPopupProps {
	winner: string;
	isOpen: boolean;
	onClose: () => void;
}

export function WinnerPopup({ winner, isOpen, onClose }: WinnerPopupProps) {
	if (!isOpen) return null;

	return (
		<Card className="w-[700px] mx-auto mt-10">
			<CardHeader>
				<CardTitle>Turniergewinner</CardTitle>
				<CardDescription>
					🎉 Herzlichen Glückwunsch! <b>{winner}</b> hat das Turnier
					gewonnen.
				</CardDescription>
			</CardHeader>
			<CardContent>
				<div className="flex justify-center">
					<Button onClick={onClose} className="w-1/2">
						Schließen
					</Button>
				</div>
			</CardContent>
			<Separator className="my-4" />
		</Card>
	);
}
