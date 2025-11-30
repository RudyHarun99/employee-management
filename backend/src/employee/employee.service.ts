import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/common/prisma.service';
import { ValidationService } from 'src/common/validation.service';
import {
  EmployeeValidation,
  CreateEmployeeRequest,
  UpdateEmployeeRequest,
} from './employee.validation';

@Injectable()
export class EmployeeService {
  constructor(
    private prisma: PrismaService,
    private validationService: ValidationService,
  ) {}

  async create(data: unknown) {
    // Validasi input dengan Zod
    const validated: CreateEmployeeRequest = this.validationService.validate(EmployeeValidation.CREATE, data);

    return this.prisma.employee.create({ data: validated });
  }

  async findAll() {
    return this.prisma.employee.findMany({
      include: { Leave: true },
    });
  }

  async findOne(id: number) {
    const employee = await this.prisma.employee.findUnique({
      where: { id },
      include: { Leave: true },
    });

    if (!employee) throw new NotFoundException('Employee not found');
    
    return employee;
  }

  async update(id: number, data: unknown) {
    const validated: UpdateEmployeeRequest = this.validationService.validate(EmployeeValidation.UPDATE, data);

    return this.prisma.employee.update({
      where: { id },
      data: validated,
      include: { Leave: true },
    });
  }

  async remove(id: number) {
    return this.prisma.employee.delete({
      where: { id }
    });
  }
}