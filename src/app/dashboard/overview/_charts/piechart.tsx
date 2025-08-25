'use client';

import { Pie, PieChart } from 'recharts';
import { useGetStats } from '@/features/stats/api/use-get-stats';
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from '@/components/ui/card';
import {
	ChartConfig,
	ChartContainer,
	ChartTooltip,
	ChartTooltipContent,
} from '@/components/ui/chart';
const chartConfig = {
	distribution: {
		label: 'distribution',
	},
	chrome: {
		label: 'Chrome',
		color: 'hsl(var(--chart-1))',
	},
	safari: {
		label: 'Safari',
		color: 'hsl(var(--chart-2))',
	},
	firefox: {
		label: 'Firefox',
		color: 'hsl(var(--chart-3))',
	},
	edge: {
		label: 'Edge',
		color: 'hsl(var(--chart-4))',
	},
	other: {
		label: 'Other',
		color: 'hsl(var(--chart-5))',
	},
} satisfies ChartConfig;

export function Component() {
	const { data } = useGetStats();
	if (!data) {
		return <p></p>;
	}
	const chartData = [
		{
			lk: '16-25',
			distribution: data.lkDistribution['16-25'],
			fill: 'var(--color-chrome)',
		},
		{
			lk: '6-15',
			distribution: data.lkDistribution['6-15'],
			fill: 'var(--color-safari)',
		},
		{
			lk: '1-5',
			distribution: data.lkDistribution['1-5'],
			fill: 'var(--color-firefox)',
		},
	];

	return (
		<Card className="flex flex-col">
			<CardHeader className="items-center pb-0">
				<CardTitle>Verteilung der Stärken</CardTitle>
				<CardDescription>andere Darstellung</CardDescription>
			</CardHeader>
			<CardContent className="flex-1 pb-0">
				<ChartContainer
					config={chartConfig}
					className="mx-auto aspect-square max-h-[250px]"
				>
					<PieChart>
						<ChartTooltip
							cursor={false}
							content={<ChartTooltipContent hideLabel />}
						/>
						<Pie
							data={chartData}
							dataKey="distribution"
							nameKey="lk"
						/>
					</PieChart>
				</ChartContainer>
			</CardContent>
			<CardFooter className="flex-col gap-2 text-sm"></CardFooter>
		</Card>
	);
}
