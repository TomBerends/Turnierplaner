import {
	Modal,
	ModalDescription,
	ModalHeader,
	ModalTitle,
} from '@/components/commons/modal';
import { AnimatedLink } from '@/components/commons/animated-link';
import { Separator } from '@/components/ui/separator';
import { SignUpForm } from '@/features/auth/components/sign-up-form';

export default function SignUpModal() {
	return (
		<Modal>
			<ModalHeader className="items-center">
				<ModalTitle>Wir freuen uns dich zu sehen!</ModalTitle>
				<ModalDescription>
					<span>Wir kennen uns schon? Dann kannst du dich </span>
					<AnimatedLink href="/sign-in">hier anmelden</AnimatedLink>
					<span>.</span>
				</ModalDescription>
				<Separator />
			</ModalHeader>
			<SignUpForm />
		</Modal>
	);
}
