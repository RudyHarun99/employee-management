import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import {
  LeaveValidation,
  CreateLeaveRequest,
  UpdateLeaveRequest,
} from './leave.validation';
import {
  differenceInCalendarDays,
  getMonth,
  getYear,
} from 'date-fns';
import { PrismaService } from 'src/common/prisma.service';
import { ValidationService } from 'src/common/validation.service';

@Injectable()
export class LeaveService {
  constructor(
    private prisma: PrismaService,
    private validationService: ValidationService,
  ) {}

  async create(data: unknown) {
    // Validasi input dengan Zod
    const validated: CreateLeaveRequest = this.validationService.validate(LeaveValidation.CREATE, data);

    const year = getYear(validated.startDate);
    const leaves = await this.prisma.leave.findMany({
      where: {
        employeeId: validated.employeeId,
        startDate: {
          gte: new Date(year, 0, 1),
          lte: new Date(year, 11, 31),
        },
      },
    });

    // Cek total cuti <= 12 hari/tahun
    const totalDaysUsed = leaves.reduce((acc, leave) => {
      return acc + differenceInCalendarDays(leave.endDate, leave.startDate) + 1;
    }, 0);

    const requestedDays = differenceInCalendarDays(validated.endDate, validated.startDate) + 1;

    if (totalDaysUsed + requestedDays > 12) {
      throw new BadRequestException('Exceed yearly leave limit (12 days)');
    }

    // Cek cuti bulan yang sama
    const requestedMonth = getMonth(validated.startDate);
    const monthConflict = leaves.some((leave) =>
      getMonth(leave.startDate) === requestedMonth
    );

    if (monthConflict) {
      throw new BadRequestException('Already used leave in this month');
    }

    return this.prisma.leave.create({ data: validated });
  }

  async findAll() {
    return this.prisma.leave.findMany({
      include: { employee: true }
    });
  }

  async findOne(id: number) {
    const leave = await this.prisma.leave.findUnique({
      where: { id },
      include: { employee: true },
    });

    if (!leave) throw new NotFoundException('Leave not found');

    return leave;
  }

  async update(id: number, data: unknown) {
    const validated: UpdateLeaveRequest = this.validationService.validate(LeaveValidation.UPDATE, data);

    return this.prisma.leave.update({
      where: { id },
      data: validated
    });
  }

  async remove(id: number) {
    return this.prisma.leave.delete({
      where: { id }
    });
  }
}
