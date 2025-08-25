import { AnimatedLink } from '@/components/commons/animated-link';
import {
	Modal,
	ModalDescription,
	ModalHeader,
	ModalTitle,
} from '@/components/commons/modal';
import { Separator } from '@/components/ui/separator';
import { SignInForm } from '@/features/auth/components/sign-in-form';

export default function SignInModal() {
	return (
		<Modal>
			<ModalHeader className="items-center">
				<ModalTitle>Wir freuen uns dich zu sehen!</ModalTitle>
				<ModalDescription>
					<span>Wir kennen uns noch nicht? Dann </span>
					<AnimatedLink href="/sign-up">registriere</AnimatedLink>
					<span> dich doch direkt jetzt.</span>
				</ModalDescription>
				<Separator />
			</ModalHeader>
			<SignInForm />
		</Modal>
	);
}
