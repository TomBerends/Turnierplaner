'use client';

import { ReactNode } from 'react';
import React from 'react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { Button } from '@/components/ui/button';

export default function Layout({
	children,
	modal,
	tree,
	participants,
}: {
	children: ReactNode;
	modal: ReactNode;
	tree: ReactNode;
	participants: ReactNode;
}) {
	const printRef = React.useRef<HTMLDivElement | null>(null);

	const handleDownloadPdf = async () => {
		const element = printRef.current;
		if (!element) {
			console.error('Das Element ist null oder nicht vorhanden');
			return;
		}
		const canvas = await html2canvas(element);
		const data = canvas.toDataURL('image/png');

		const pdf = new jsPDF();
		const imgProperties = pdf.getImageProperties(data);
		const pdfWidth = pdf.internal.pageSize.getWidth();
		const pdfHeight =
			(imgProperties.height * pdfWidth) / imgProperties.width;

		pdf.addImage(data, 'PNG', 0, 0, pdfWidth, pdfHeight);
		pdf.save('print.pdf');
	};
	return (
		<>
			<div className="absolute">{modal}</div>
			<div className="flex justify-between">
				<div className="flex flex-col flex-initial">
					<div ref={printRef}>
						<div className="flex-initial">{tree}</div>
					</div>
					<div className="flex-initial mx-4 mt-3">
						{children}
						<Button onClick={handleDownloadPdf}>
							als PDF herunterladen
						</Button>
					</div>
				</div>
				{participants}
			</div>
		</>
	);
}
