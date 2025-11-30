import { Module } from '@nestjs/common';
import { LeaveService } from './leave.service';
import { LeaveController } from './leave.controller';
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
  controllers: [LeaveController],
  providers: [
    LeaveService,
    PrismaService,
    JwtAuthGuard,
  ],
})
export class LeaveModule {}
