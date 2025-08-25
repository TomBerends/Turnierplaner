import {
	Modal,
	ModalDescription,
	ModalHeader,
	ModalTitle,
} from '@/components/commons/modal';
import { QRCode } from '@/components/commons/qrcode';

export default async function QRModal({
	params,
}: {
	params: Promise<{ tournamentID: string }>;
}) {
	const { tournamentID } = await params;

	return (
		<Modal className="w-[250px] justify-items-center">
			<ModalHeader>
				<ModalTitle>Link zum Turnier!</ModalTitle>
				<ModalDescription className="px-1">
					Code scannen, um das Turnier anzusehen und sich anzumelden!
				</ModalDescription>
			</ModalHeader>
			<QRCode
				target={`/tournament/${tournamentID}`}
				size={150}
				alt={'QR Code für das Turnier'}
			/>
		</Modal>
	);
}
