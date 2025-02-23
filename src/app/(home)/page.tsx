import { AnimatedLink } from '@/components/commons/animated-link';
import { getUser } from '@/features/auth/actions';
import { UserDocument } from '@/models/user';
import { getSessionToken } from '@/features/auth/actions';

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
							Wenn du Turniere erstellen und verwalten willst bist
							du hier genau richtig!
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
			<div className="flex justify-center gap-4">
				<div className="group relative cursor-pointer overflow-hidden bg-white px-6 pt-10 pb-8 shadow-xl ring-1 ring-gray-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:max-w-sm sm:rounded-lg sm:px-10">
					<span className="absolute top-10 z-0 h-20 w-20 rounded-full bg-primary-500 transition-all duration-300 group-hover:scale-[10]"></span>
					<div className="relative z-10 mx-auto max-w-md">
						<span className="grid h-20 w-20 place-items-center rounded-full bg-primary-500 transition-all duration-300 group-hover:bg-primary-400"></span>
						<div className="space-y-4 pt-4 text-base leading-7 text-gray-600 transition-all duration-300 group-hover:text-white/90">
							<p>
								Lorem, ipsum dolor sit amet consectetur
								adipisicing elit. Sed repellat doloribus nisi,
								vitae itaque odit quas praesentium officiis
								ullam repellendus, voluptates nesciunt veniam
								molestiae voluptas autem eaque! Sit, voluptate
								ipsa.
							</p>
						</div>
						<p>
							<AnimatedLink>Klicke hier</AnimatedLink>
						</p>
					</div>
				</div>

				<div className="group relative cursor-pointer overflow-hidden bg-white px-6 pt-10 pb-8 shadow-xl ring-1 ring-gray-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:max-w-sm sm:rounded-lg sm:px-10">
					<span className="absolute top-10 z-0 h-20 w-20 rounded-full bg-primary-500 transition-all duration-300 group-hover:scale-[10]"></span>
					<div className="relative z-10 mx-auto max-w-md">
						<span className="grid h-20 w-20 place-items-center rounded-full bg-primary-500 transition-all duration-300 group-hover:bg-primary-400"></span>
						<div className="space-y-4 pt-4 text-base leading-7 text-gray-600 transition-all duration-300 group-hover:text-white/90">
							<p>ANGEMELDET</p>
						</div>
						<p>
							<AnimatedLink>Klicke hier</AnimatedLink>
						</p>
					</div>
				</div>

				<div className="group relative cursor-pointer overflow-hidden bg-white px-6 pt-10 pb-8 shadow-xl ring-1 ring-gray-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:max-w-sm sm:rounded-lg sm:px-10">
					<span className="absolute top-10 z-0 h-20 w-20 rounded-full bg-primary-500 transition-all duration-300 group-hover:scale-[10]"></span>
					<div className="relative z-10 mx-auto max-w-md">
						<span className="grid h-20 w-20 place-items-center rounded-full bg-primary-500 transition-all duration-300 group-hover:bg-primary-400"></span>
						<div className="space-y-4 pt-4 text-base leading-7 text-gray-600 transition-all duration-300 group-hover:text-white/90">
							<p>
								Lorem, ipsum dolor sit amet consectetur
								adipisicing elit. Sed repellat doloribus nisi,
								vitae itaque odit quas praesentium officiis
								ullam repellendus, voluptates nesciunt veniam
								molestiae voluptas autem eaque! Sit, voluptate
								ipsa.
							</p>
						</div>
					</div>
					<p>
						<AnimatedLink>Klicke hier</AnimatedLink>
					</p>
				</div>
			</div>
		</div>
	);
}

function HomeComponentLoggedOut() {
	return (
		<div className="relative flex flex-col justify-center overflow-hidden bg-white py-6 sm:py-12">
			<div className="flex justify-center gap-4">
				<div className="group relative cursor-pointer overflow-hidden bg-white px-6 pt-10 pb-8 shadow-xl ring-1 ring-gray-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:max-w-sm sm:rounded-lg sm:px-10">
					<span className="absolute top-10 z-0 h-20 w-20 rounded-full bg-primary-500 transition-all duration-300 group-hover:scale-[10]"></span>
					<div className="relative z-10 mx-auto max-w-md">
						<span className="grid h-20 w-20 place-items-center rounded-full bg-primary-500 transition-all duration-300 group-hover:bg-primary-400"></span>
						<div className="space-y-4 pt-4 text-base leading-7 text-gray-600 transition-all duration-300 group-hover:text-white/90">
							<p>
								Lorem, ipsum dolor sit amet consectetur
								adipisicing elit. Sed repellat doloribus nisi,
								vitae itaque odit quas praesentium officiis
								ullam repellendus, voluptates nesciunt veniam
								molestiae voluptas autem eaque! Sit, voluptate
								ipsa.
							</p>
						</div>
						<p>
							<AnimatedLink>Klicke hier</AnimatedLink>
						</p>
					</div>
				</div>

				<div className="group relative cursor-pointer overflow-hidden bg-white px-6 pt-10 pb-8 shadow-xl ring-1 ring-gray-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:max-w-sm sm:rounded-lg sm:px-10">
					<span className="absolute top-10 z-0 h-20 w-20 rounded-full bg-primary-500 transition-all duration-300 group-hover:scale-[10]"></span>
					<div className="relative z-10 mx-auto max-w-md">
						<span className="grid h-20 w-20 place-items-center rounded-full bg-primary-500 transition-all duration-300 group-hover:bg-primary-400"></span>
						<div className="space-y-4 pt-4 text-base leading-7 text-gray-600 transition-all duration-300 group-hover:text-white/90">
							<p>ABBBBGEMELDET</p>
						</div>
						<p>
							<AnimatedLink>Klicke hier</AnimatedLink>
						</p>
					</div>
				</div>

				<div className="group relative cursor-pointer overflow-hidden bg-white px-6 pt-10 pb-8 shadow-xl ring-1 ring-gray-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:max-w-sm sm:rounded-lg sm:px-10">
					<span className="absolute top-10 z-0 h-20 w-20 rounded-full bg-primary-500 transition-all duration-300 group-hover:scale-[10]"></span>
					<div className="relative z-10 mx-auto max-w-md">
						<span className="grid h-20 w-20 place-items-center rounded-full bg-primary-500 transition-all duration-300 group-hover:bg-primary-400"></span>
						<div className="space-y-4 pt-4 text-base leading-7 text-gray-600 transition-all duration-300 group-hover:text-white/90">
							<p>
								Lorem, ipsum dolor sit amet consectetur
								adipisicing elit. Sed repellat doloribus nisi,
								vitae itaque odit quas praesentium officiis
								ullam repellendus, voluptates nesciunt veniam
								molestiae voluptas autem eaque! Sit, voluptate
								ipsa.
							</p>
						</div>
					</div>
					<p>
						<AnimatedLink>Klicke hier</AnimatedLink>
					</p>
				</div>
			</div>
		</div>
	);
}
