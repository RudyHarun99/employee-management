import { z } from 'zod';
import { Gender } from '@prisma/client';

export const EmployeeValidation = {
  CREATE: z.object({
    firstName: z.string().min(1).max(20),
    lastName: z.string().max(20).optional(),
    email: z.string().max(50),
    phoneNumber: z.string().min(1).max(20),
    address: z.string().min(1),
    gender: z.enum(Gender),
  }),

  UPDATE: z.object({
    firstName: z.string().min(1).max(20).optional(),
    lastName: z.string().max(20).optional(),
    email: z.string().max(50).optional(),
    phoneNumber: z.string().min(1).max(20).optional(),
    address: z.string().min(1).optional(),
    gender: z.enum(Gender).optional(),
  }),
};

export type CreateEmployeeRequest = z.infer<typeof EmployeeValidation.CREATE>;
export type UpdateEmployeeRequest = z.infer<typeof EmployeeValidation.UPDATE>;