import { Module } from '@nestjs/common';
import { AdminService } from './admin.service';
import { AdminController } from './admin.controller';
import { JwtModule } from '@nestjs/jwt';
import { ValidationService } from 'src/common/validation.service';
import { PrismaService } from 'src/common/prisma.service';

@Module({
  imports: [
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'supersecretkey',
      signOptions: { expiresIn: '15m' },
    }),
  ],
  controllers: [AdminController],
  providers: [
    AdminService,
    ValidationService,
    PrismaService,
  ],
  exports: [AdminService],
})
export class AdminModule {}
