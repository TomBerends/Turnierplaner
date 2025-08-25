'use client';

import { useGetStats } from '@/features/stats/api/use-get-stats';
import {
	Bar,
	BarChart,
	CartesianGrid,
	LabelList,
	XAxis,
	YAxis,
} from 'recharts';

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
		label: 'Verteilung',
		color: 'hsl(var(--chart-1))',
	},
	label: {
		color: 'hsl(var(--background))',
	},
} satisfies ChartConfig;

export function CustomBarChart() {
	const { data } = useGetStats();
	if (!data) {
		return <p></p>;
	}
	const chartData = [
		{ lk: '16-25', distribution: data.lkDistribution['16-25'] },
		{ lk: '6-15', distribution: data.lkDistribution['6-15'] },
		{ lk: '1-5', distribution: data.lkDistribution['1-5'] },
	];

	return (
		<Card>
			<CardHeader>
				<CardTitle>Verteilung der Leistungsklassen</CardTitle>
				<CardDescription>innerhalb von drei Klassen</CardDescription>
			</CardHeader>
			<CardContent>
				<ChartContainer config={chartConfig}>
					<BarChart
						accessibilityLayer
						data={chartData}
						layout="vertical"
						margin={{ right: 16 }}
					>
						<CartesianGrid horizontal={false} />
						<YAxis
							dataKey="lk"
							type="category"
							tickLine={false}
							tickMargin={10}
							axisLine={false}
							tickFormatter={(value) => value.slice(0, 3)}
						/>
						<XAxis dataKey="distribution" type="number" />
						<ChartTooltip
							cursor={false}
							content={<ChartTooltipContent indicator="line" />}
						/>
						<Bar
							dataKey="distribution"
							layout="vertical"
							fill="var(--color-distribution)"
							radius={4}
						>
							<LabelList
								dataKey="lk"
								position="insideLeft"
								offset={8}
								className="fill-[--color-label]"
								fontSize={12}
							/>
							<LabelList
								dataKey="distribution"
								position="right"
								offset={8}
								className="fill-foreground"
								fontSize={12}
							/>
						</Bar>
					</BarChart>
				</ChartContainer>
			</CardContent>
			<CardFooter className="flex-col items-start gap-2 text-sm"></CardFooter>
		</Card>
	);
}
