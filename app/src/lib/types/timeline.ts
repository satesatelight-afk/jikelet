import * as z from 'zod';

export const TimeLine = z.object({
	title: z.string(),
	content: z.string(),
	detail_content: z.string()
});

export type TimeLine = z.infer<typeof TimeLine>;

export const TimeLines = z.array(TimeLine);

export type TimeLines = z.infer<typeof TimeLines>;
