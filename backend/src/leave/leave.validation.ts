import { z } from 'zod';

export const LeaveValidation = {
  CREATE: z.object({
    reason: z.string().min(1),
    startDate: z.coerce.date(),
    endDate: z.coerce.date(),
    employeeId: z.number().int(),
  }),
  UPDATE: z.object({
    reason: z.string().min(1).optional(),
    startDate: z.coerce.date().optional(),
    endDate: z.coerce.date().optional(),
    employeeId: z.number().int().optional(),
  }),
};

export type CreateLeaveRequest = z.infer<typeof LeaveValidation.CREATE>;
export type UpdateLeaveRequest = z.infer<typeof LeaveValidation.UPDATE>;