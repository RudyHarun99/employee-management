import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { JwtService } from '@nestjs/jwt';
import { AdminValidation } from './admin.validation';
import { PrismaService } from 'src/common/prisma.service';
import { ValidationService } from 'src/common/validation.service';

@Injectable()
export class AdminService {
  constructor(
    private prisma: PrismaService,
    private validationService: ValidationService,
    private jwtService: JwtService,
  ) {}

  async register(request: unknown) {
    const data = this.validationService.validate(
      AdminValidation.REGISTER,
      request
    );

    const exists = await this.prisma.admin.findUnique({
      where: {
        email: data.email
      }
    });

    if (exists) throw new Error('Email already exists');

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const admin = await this.prisma.admin.create({
      data: {
        ...data,
        password: hashedPassword
      }
    });

    return {
      ...admin,
      password: undefined
    };
  }

  async login(request: unknown) {
    const data = this.validationService.validate(
      AdminValidation.LOGIN,
      request
    );

    const admin = await this.prisma.admin.findUnique({
      where: {
        email: data.email
      }
    });

    if (!admin) throw new Error('Invalid credentials');

    const valid = await bcrypt.compare(data.password, admin.password);
    if (!valid) throw new Error('Invalid credentials');

    const payload = { sub: admin.id, email: admin.email };
    const accessToken = this.jwtService.sign(payload, {
        expiresIn: '15m'
      });
    const refreshToken = this.jwtService.sign(payload, {
      expiresIn: '7d'
    });

    return {
      accessToken,
      refreshToken,
      admin: {
        ...admin,
        password: undefined
      }
    };
  }

  async getAll() {
    return this.prisma.admin.findMany({
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        birthDate: true,
        gender: true
      }
    });
  }

  async getById(id: number) {
    return this.prisma.admin.findUnique({
      where: { id },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        birthDate: true,
        gender: true
      }
    });
  }

  async update(id: number, request: unknown) {
    const data = this.validationService.validate(
      AdminValidation.UPDATE,
      request
    );

    if (data.password) data.password = await bcrypt.hash(data.password, 10);

    return this.prisma.admin.update({
      where: { id },
      data,
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        birthDate: true,
        gender: true
      }
    });
  }

  async delete(id: number) {
    return this.prisma.admin.delete({
      where: { id },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true
      }
    });
  }

  async verifyRefreshToken(token: string) {
    try {
      return this.jwtService.verify(token);
    } catch {
      throw new Error('Invalid refresh token');
    }
  }

  async refreshAccessToken(payload: any) {
    return this.jwtService.sign({
      sub: payload.sub,
      email: payload.email
    }, {
      expiresIn: '15m'
    });
  }
}
