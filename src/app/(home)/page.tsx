import LoginBanner from './login-banner';
import { TournamentCmd } from '@/app/(home)/tournamentCmd';
import { getUser } from '@/features/auth/actions';
import { UserDocument } from '@/models/user';

export default async function HomePage() {
	const user: UserDocument | null = await getUser();

	const text =
		user && user.email === 'fynn-luca.schmitz@student.ibs-ol.de'
			? 'Wir müssen reden...'
			: 'Schön, dass du da bist!';

	return (
		<div className="relative">
			<section className="h-[calc(100vh-3rem)] justify-items-center align-middle relative flex justify-center items-start pt-10">
				{user && (
					<div className="text-6xl font-extrabold w-full text-center pb-8">
						<span>Hallo </span>
						<span className="text-emerald-600">
							{user.username}
						</span>
						<br />
						<span>{text}</span>
					</div>
				)}
				<div className="bg-white shadow-lg rounded-lg p-4 w-3/4 md:w-1/2 lg:w-1/3 text-center z-20">
					<TournamentCmd />
				</div>
			</section>
			<section className="sticky top-0 h-screen z-10">
				{!user && (
					<LoginBanner className="sticky top-0 z-30 shadow-lg bottom-0" />
				)}
			</section>
		</div>
	);
}
