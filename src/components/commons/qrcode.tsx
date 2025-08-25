'use client';

import Image, { ImageLoaderProps } from 'next/image';

const QRCodeLoader = ({ src, width }: ImageLoaderProps) => {
	return `https://api.qrserver.com/v1/create-qr-code/?size=${width}x${width}&data=${process.env.NEXT_PUBLIC_APP_URL!}${src}`;
};

export function QRCode({
	className,
	id,
	target,
	size,
	alt,
}: {
	className?: string;
	id?: string;
	target: string;
	size: number;
	alt: string;
}) {
	return (
		<Image
			className={className}
			id={id}
			loader={QRCodeLoader}
			src={target}
			width={size}
			height={size}
			alt={alt}
		/>
	);
}
