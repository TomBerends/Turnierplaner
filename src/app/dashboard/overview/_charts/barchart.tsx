'use client';

import { Bar, BarChart, CartesianGrid, XAxis } from 'recharts';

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
const chartData = [
	{ turnier: 'T1', anzahl: 186 },
	{ turnier: 'T2', anzahl: 305 },
	{ turnier: 'T3', anzahl: 237 },
	{ turnier: 'T4', anzahl: 73 },
	{ turnier: 'T5', anzahl: 209 },
	{ turnier: 'T6', anzahl: 214 },
];

const chartConfig = {
	anzahl: {
		label: 'Anzahl an Spielern',
		color: 'hsl(var(--chart-1))',
	},
} satisfies ChartConfig;

export function BarCharts() {
	return (
		<Card>
			<CardHeader>
				<CardTitle>Anzahl Spieler pro Turnier</CardTitle>
				<CardDescription></CardDescription>
			</CardHeader>
			<CardContent>
				<ChartContainer config={chartConfig}>
					<BarChart accessibilityLayer data={chartData}>
						<CartesianGrid vertical={false} />
						<XAxis
							dataKey="turnier"
							tickLine={false}
							tickMargin={10}
							axisLine={false}
							tickFormatter={(value) => value.slice(0, 3)}
						/>
						<ChartTooltip
							cursor={false}
							content={<ChartTooltipContent hideLabel />}
						/>
						<Bar
							dataKey="anzahl"
							fill="var(--color-anzahl)"
							radius={8}
						/>
					</BarChart>
				</ChartContainer>
			</CardContent>
			<CardFooter className="flex-col items-start gap-2 text-sm"></CardFooter>
		</Card>
	);
}
