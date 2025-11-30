import { Module } from '@nestjs/common';
import { CommonModule } from './common/common.module';
import { AdminModule } from './admin/admin.module';
import { EmployeeModule } from './employee/employee.module';
import { LeaveModule } from './leave/leave.module';

@Module({
  imports: [
    CommonModule,
    AdminModule,
    EmployeeModule,
    LeaveModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
