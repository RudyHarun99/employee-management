import { Module } from '@nestjs/common';
import { EmployeeService } from './employee.service';
import { EmployeeController } from './employee.controller';
import { PrismaService } from 'src/common/prisma.service';
import { JwtAuthGuard } from 'src/common/jwt-auth.guard';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'supersecretkey',
      signOptions: { expiresIn: '15m' },
    }),
  ],
  controllers: [EmployeeController],
  providers: [
    EmployeeService,
    PrismaService,
    JwtAuthGuard,
  ],
  exports: [EmployeeService],
})
export class EmployeeModule {}
