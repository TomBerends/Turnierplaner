import { QRCode } from '@/components/commons/qrcode';

export default async function QRCodePage({
	params,
}: {
	params: Promise<{ tournamentID: string }>;
}) {
	const { tournamentID } = await params;

	return (
		<QRCode
			target={`/tournament/${tournamentID}`}
			size={150}
			alt={'QR Code für das Turnier'}
		/>
	);
}
