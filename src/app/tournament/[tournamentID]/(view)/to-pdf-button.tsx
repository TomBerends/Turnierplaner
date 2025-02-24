'use client';

import { useTournamentContext } from '@/app/tournament/[tournamentID]/(view)/tournament-context';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { Button } from '@/components/ui/button';
import React, { ReactNode } from 'react';

export function ToPDFButton({ children }: { children: ReactNode }) {
	const tournamentContext = useTournamentContext();
	const treeRef = tournamentContext?.treeRef;

	const handleDownloadPdf = async () => {
		const element = treeRef?.current;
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
		pdf.save('turnierbaum.pdf');
	};

	return <Button onClick={handleDownloadPdf}>{children}</Button>;
}
