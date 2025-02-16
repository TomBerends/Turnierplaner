import mongoose from 'mongoose';
import { z } from 'zod';

export const participantDataSchema = z.object({
    name: z
    .string({ required_error: 'Gebe deinen vollen Namen ein!'})
    .trim()
    .min(1, 'Geb deinen vollen Namen ein' ),
    
    lk: z
    .number({ required_error: 'Gebe deine Leistungsklasse ein!'})
    .min(1, 'Gebe deine Leistungsklasse ein!')
    .max(25, 'Bitte trage eine gültige Leistungsklasse ein!')
    .int('Gib bitte eine Nummer ein!')
})
export const participantSchema = z.object({
    user: z
    .custom<mongoose.Types.ObjectId>(),

    data: z
    .custom<mongoose.Types.ObjectId>()
})
