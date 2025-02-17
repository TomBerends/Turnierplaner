import { getUser } from '@/features/auth/actions';
import { UserDocument } from '@/models/user';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default async function HomePage() {
	const user: UserDocument | null = await getUser();

	return (
		<div className="relative bg-primary-600">
			<div className="absolute bottom-0 left-0 w-full">
				<svg
					viewBox="0 0 224 12"
					fill="currentColor"
					className="-mb-[1px] w-full text-white"
					preserveAspectRatio="none"
				>
					<path d="M0,0 C48.8902582,6.27314026 86.2235915,9.40971039 112,9.40971039 C137.776408,9.40971039 175.109742,6.27314026 224,0 L224,12.0441132 L0,12.0441132 L0,0 Z"></path>
				</svg>
			</div>
			<div className="mx-auto px-4 py-4 sm:max-w-xl md:max-w-full md:px-24 lg:max-w-screen-xl lg:px-8 lg:py-8">
				<div className="relative max-w-2xl sm:mx-auto sm:max-w-xl sm:text-center md:max-w-2xl">
					<div className="justify-items-center align-middle sticky top-0">
						{user && (
							<div className="text-6xl font-extrabold w-full text-center pb-8">
								<span className="text-primary-foreground">
									Hallo{' '}
								</span>
								<span className="text-primary-300">
									{user.username}
								</span>

								<span className="text-primary-foreground">
									!
								</span>
							</div>
						)}
					</div>
					<h2 className="mb-6 text-center font-sans text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl sm:leading-none">
						Turniere schnell und einfach erstellen!
					</h2>
					<p className="mb-8 text-center text-base text-primary-foreground md:text-lg">
						Wenn du Turniere erstellen und verwalten willst bist du
						hier genau richtig!
					</p>
					<Button asChild>
						<Link
							href="/turnier"
							className="sm:w-auto sm:px-8 sm:py-4 md:px-10 md:py-5"
						>
							Turnier erstellen
						</Link>
					</Button>
				</div>
			</div>
		</div>
	);
}
