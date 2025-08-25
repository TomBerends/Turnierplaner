import { AnimatedLink } from '@/components/commons/animated-link';
import { getUser } from '@/features/auth/server/actions';
import { UserDocument } from '@/models/user';
import { getSessionToken } from '@/features/auth/server/actions';

export default async function HomePage() {
	const user: UserDocument | null = await getUser();
	const sessionToken = await getSessionToken();

	return (
		<>
			<div className="relative bg-primary-600 text-primary-foreground">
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
						<div className="justify-items-center align-middle">
							{user && (
								<div className="text-6xl font-extrabold w-full text-center pb-8">
									<span>Hallo </span>
									<span className="text-primary-300">
										{user.username}
									</span>
									<span>!</span>
								</div>
							)}
						</div>
						<h2 className="mb-6 text-center font-sans text-3xl font-bold tracking-tight sm:text-4xl sm:leading-none">
							Turniere schnell und einfach erstellen!
						</h2>
						<p className="mb-8 text-center text-base md:text-lg">
							Wenn du Turniere erstellen und verwalten willst,
							bist du hier genau richtig!
						</p>
					</div>
				</div>
			</div>
			<>
				{sessionToken ? (
					<HomeComponentLoggedIn />
				) : (
					<HomeComponentLoggedOut />
				)}
			</>
		</>
	);
}

function HomeComponentLoggedIn() {
	return (
		<div className="relative flex flex-col justify-center overflow-hidden bg-white py-6 sm:py-12">
			<div className="flex flex-wrap justify-center gap-6 md:flex-nowrap">
				<div className="group relative w-full cursor-pointer overflow-hidden bg-white px-6 pt-10 pb-8 shadow-xl ring-1 ring-gray-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:max-w-sm sm:rounded-lg sm:px-10">
					<span className="absolute top-10 z-0 h-20 w-20 rounded-full bg-primary-500 transition-all duration-300 group-hover:scale-[10]"></span>
					<div className="relative z-10 mx-auto max-w-md">
						<span className="grid h-20 w-20 place-items-center rounded-full bg-primary-500 transition-all duration-300 group-hover:bg-primary-400">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="24"
								height="24"
								viewBox="0 0 24 24"
								fill="none"
								stroke="white"
								strokeWidth="2"
								strokeLinecap="round"
								strokeLinejoin="round"
								className="lucide lucide-medal"
							>
								<path d="M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15" />
								<path d="M11 12 5.12 2.2" />
								<path d="m13 12 5.88-9.8" />
								<path d="M8 7h8" />
								<circle cx="12" cy="17" r="5" />
								<path d="M12 18v-2h-.5" />
							</svg>
						</span>
						<div className="space-y-4 pt-4 text-base leading-7 text-gray-600 transition-all duration-300 group-hover:text-white/90">
							<p>
								Erstelle ein Turnier und finde heraus, wer der
								beste Spieler in deinem Umkreis ist!
							</p>
						</div>
						<p>
							<AnimatedLink href="/tournament/create">
								Klicke hier
							</AnimatedLink>
						</p>
					</div>
				</div>
				<div className="group relative w-full cursor-pointer overflow-hidden bg-white px-6 pt-10 pb-8 shadow-xl ring-1 ring-gray-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:max-w-sm sm:rounded-lg sm:px-10">
					<span className="absolute top-10 z-0 h-20 w-20 rounded-full bg-primary-500 transition-all duration-300 group-hover:scale-[10]"></span>
					<div className="relative z-10 mx-auto max-w-md">
						<span className="grid h-20 w-20 place-items-center rounded-full bg-primary-500 transition-all duration-300 group-hover:bg-primary-400">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="24"
								height="24"
								viewBox="0 0 24 24"
								fill="none"
								stroke="white"
								strokeWidth="2"
								strokeLinecap="round"
								strokeLinejoin="round"
								className="lucide lucide-users-round"
							>
								<path d="M18 21a8 8 0 0 0-16 0" />
								<circle cx="10" cy="8" r="5" />
								<path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3" />
							</svg>
						</span>
						<div className="space-y-4 pt-4 text-base leading-7 text-gray-600 transition-all duration-300 group-hover:text-white/90">
							<p>
								Finde heraus, wer wir sind und was unsere
								Mission ist!
							</p>
						</div>
						<p>
							<AnimatedLink href="/aboutus">
								Klicke hier
							</AnimatedLink>
						</p>
					</div>
				</div>
				<div className="group relative w-full cursor-pointer overflow-hidden bg-white px-6 pt-10 pb-8 shadow-xl ring-1 ring-gray-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:max-w-sm sm:rounded-lg sm:px-10">
					<span className="absolute top-10 z-0 h-20 w-20 rounded-full bg-primary-500 transition-all duration-300 group-hover:scale-[10]"></span>
					<div className="relative z-10 mx-auto max-w-md">
						<span className="grid h-20 w-20 place-items-center rounded-full bg-primary-500 transition-all duration-300 group-hover:bg-primary-400">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="24"
								height="24"
								viewBox="0 0 24 24"
								fill="none"
								stroke="white"
								strokeWidth="2"
								strokeLinecap="round"
								strokeLinejoin="round"
								className="lucide lucide-layout-dashboard"
							>
								<rect width="7" height="9" x="3" y="3" rx="1" />
								<rect
									width="7"
									height="5"
									x="14"
									y="3"
									rx="1"
								/>
								<rect
									width="7"
									height="9"
									x="14"
									y="12"
									rx="1"
								/>
								<rect
									width="7"
									height="5"
									x="3"
									y="16"
									rx="1"
								/>
							</svg>
						</span>
						<div className="space-y-4 pt-4 text-base leading-7 text-gray-600 transition-all duration-300 group-hover:text-white/90">
							<p>
								Gucke dir deine laufenden Turniere an und checke
								den Status!
							</p>
						</div>
					</div>
					<p>
						<AnimatedLink href="/dashboard/tournaments">
							Klicke hier
						</AnimatedLink>
					</p>
				</div>
			</div>
		</div>
	);
}

function HomeComponentLoggedOut() {
	return (
		<div className="relative flex flex-col justify-center overflow-hidden bg-white py-6 sm:py-12">
			<div className="flex flex-wrap justify-center gap-6 md:flex-nowrap">
				<div className="group relative w-full cursor-pointer overflow-hidden bg-white px-6 pt-10 pb-8 shadow-xl ring-1 ring-gray-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:max-w-sm sm:rounded-lg sm:px-10">
					<span className="absolute top-10 z-0 h-20 w-20 rounded-full bg-primary-500 transition-all duration-300 group-hover:scale-[10]"></span>
					<div className="relative z-10 mx-auto max-w-md">
						<span className="grid h-20 w-20 place-items-center rounded-full bg-primary-500 transition-all duration-300 group-hover:bg-primary-400">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="24"
								height="24"
								viewBox="0 0 24 24"
								fill="none"
								stroke="white"
								strokeWidth="2"
								strokeLinecap="round"
								strokeLinejoin="round"
								className="lucide lucide-bot"
							>
								<path d="M12 8V4H8" />
								<rect
									width="16"
									height="12"
									x="4"
									y="8"
									rx="2"
								/>
								<path d="M2 14h2" />
								<path d="M20 14h2" />
								<path d="M15 13v2" />
								<path d="M9 13v2" />
							</svg>
						</span>
						<div className="space-y-4 pt-4 text-base leading-7 text-gray-600 transition-all duration-300 group-hover:text-white/90">
							<p>
								Automatisierte Turnierorganisation: Der IBS
								Turnierplaner übernimmt die gesamte Planung und
								Verwaltung.
							</p>
						</div>
					</div>
				</div>
				<div className="group relative w-full cursor-pointer overflow-hidden bg-white px-6 pt-10 pb-8 shadow-xl ring-1 ring-gray-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:max-w-sm sm:rounded-lg sm:px-10">
					<span className="absolute top-10 z-0 h-20 w-20 rounded-full bg-primary-500 transition-all duration-300 group-hover:scale-[10]"></span>
					<div className="relative z-10 mx-auto max-w-md">
						<span className="grid h-20 w-20 place-items-center rounded-full bg-primary-500 transition-all duration-300 group-hover:bg-primary-400">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="24"
								height="24"
								viewBox="0 0 24 24"
								fill="none"
								stroke="white"
								strokeWidth="2"
								strokeLinecap="round"
								strokeLinejoin="round"
								className="lucide lucide-monitor-smartphone"
							>
								<path d="M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8" />
								<path d="M10 19v-3.96 3.15" />
								<path d="M7 19h5" />
								<rect
									width="6"
									height="10"
									x="16"
									y="12"
									rx="2"
								/>
							</svg>
						</span>
						<div className="space-y-4 pt-4 text-base leading-7 text-gray-600 transition-all duration-300 group-hover:text-white/90">
							<p>
								Übersichtliche Spielergebnisdarstellung: Alle
								Ergebnisse sind sofort abrufbar und gut
								strukturiert sichtbar.
							</p>
						</div>
					</div>
				</div>
				<div className="group relative w-full cursor-pointer overflow-hidden bg-white px-6 pt-10 pb-8 shadow-xl ring-1 ring-gray-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:max-w-sm sm:rounded-lg sm:px-10">
					<span className="absolute top-10 z-0 h-20 w-20 rounded-full bg-primary-500 transition-all duration-300 group-hover:scale-[10]"></span>
					<div className="relative z-10 mx-auto max-w-md">
						<span className="grid h-20 w-20 place-items-center rounded-full bg-primary-500 transition-all duration-300 group-hover:bg-primary-400">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="24"
								height="24"
								viewBox="0 0 24 24"
								fill="none"
								stroke="white"
								strokeWidth="2"
								strokeLinecap="round"
								strokeLinejoin="round"
								className="lucide lucide-file-sliders"
							>
								<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
								<path d="M14 2v4a2 2 0 0 0 2 2h4" />
								<path d="M8 12h8" />
								<path d="M10 11v2" />
								<path d="M8 17h8" />
								<path d="M14 16v2" />
							</svg>
						</span>
						<div className="space-y-4 pt-4 text-base leading-7 text-gray-600 transition-all duration-300 group-hover:text-white/90">
							<p>
								Effiziente und fehlerfreie Ablaufsteuerung: Das
								System sorgt für einen reibungslosen und fairen
								Turnierverlauf.
							</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
