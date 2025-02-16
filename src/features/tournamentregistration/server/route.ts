import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';
import { participantDataSchema } from '@/features/tournamentregistration/schemas';
import mongoose from 'mongoose';
import ParticipantData from '@/models/participant-data';
import Participant from '@/models/participant';

const app = new Hono()
.post('/self-application', zValidator('json', participantDataSchema), async (c) => {
    const { name, lk } = c.req.valid('json');

    await mongoose.connect(process.env.DB_URI!);

    const participantData = new ParticipantData({ name, lk });

    await participantData.save();

    const participant = new Participant({ data: participantData._id});

    await participant.save();

    return c.json({ success: true });
});

export default app;
