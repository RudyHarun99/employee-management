import { Gender } from '@prisma/client';
import { z } from 'zod';

export const AdminValidation = {
  REGISTER: z.object({
    firstName: z.string().min(1).max(20),
    lastName: z.string().min(1).max(20),
    email: z.string().min(1).max(50),
    birthDate: z.coerce.date(),
    gender: z.enum(Gender),
    password: z.string().min(6).max(50),
  }),
  LOGIN: z.object({
    email: z.string().min(1).max(50),
    password: z.string().min(6).max(50),
  }),
  UPDATE: z.object({
    firstName: z.string().min(1).max(20).optional(),
    lastName: z.string().min(1).max(20).optional(),
    email: z.string().min(1).max(50).optional(),
    birthDate: z.coerce.date().optional(),
    gender: z.enum(Gender).optional(),
    password: z.string().min(1).max(50).optional(),
  }),
}
