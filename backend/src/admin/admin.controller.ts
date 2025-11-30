import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Patch,
  Delete,
  Res,
  Req,
  UseGuards,
  HttpStatus,
  BadRequestException,
} from '@nestjs/common';
import { AdminService } from './admin.service';
import { JwtAuthGuard } from 'src/common/jwt-auth.guard';
import { RegisterAdminDto } from './dto/register-admin.dto';
import { LoginAdminDto } from './dto/login-admin.dto';
import { UpdateAdminDto } from './dto/update-admin.dto';
import type { Response, Request } from 'express';

interface JwtRequest extends Request {
  user: {
    sub: number;
    email: string;
  };
}

@Controller('admin')
export class AdminController {
  constructor(private adminService: AdminService) {}

  @Post('register')
  async register(
    @Body() body: RegisterAdminDto
  ) {
    const admin = await this.adminService.register(body);
    return {
      status: HttpStatus.CREATED,
      message: 'Admin registered successfully',
      data: admin,
    };
  }

  @Post('login')
  async login(
    @Body() body: LoginAdminDto,
    @Res({ passthrough: true }) res: Response
  ) {
    const {
      accessToken,
      refreshToken,
      admin
    } = await this.adminService.login(body);

    res.cookie('access_token', accessToken, {
      httpOnly: true,
      sameSite: 'strict',
      maxAge: 15 * 60 * 1000,
    });

    res.cookie('refresh_token', refreshToken, {
      httpOnly: true,
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    return {
      status: HttpStatus.OK,
      message: 'Login successful',
      data: admin,
    };
  }

  @Post('refresh')
  async refresh(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response
  ) {
    const payload = await this.adminService.verifyRefreshToken(
      req.cookies['refresh_token']
    );

    const newAccessToken = await this.adminService.refreshAccessToken(payload);

    res.cookie('access_token', newAccessToken, {
      httpOnly: true,
      sameSite: 'strict',
      maxAge: 15 * 60 * 1000
    });

    return {
      status: HttpStatus.OK,
      message: 'Access token refreshed',
    };
  }

  @Post('logout')
  logout(@Res({ passthrough: true }) res: Response) {
    res.clearCookie('access_token');
    res.clearCookie('refresh_token');

    return {
      status: HttpStatus.OK,
      message: 'Logged out successfully',
    };
  }

  @Get()
  async getAll() {
    const admins = await this.adminService.getAll();
    return {
      status: HttpStatus.OK,
      message: 'Admins fetched successfully',
      data: admins,
    };
  }

  @Get(':id')
  async getOne(@Param('id') id: string) {
    const admin = await this.adminService.getById(Number(id));
    return {
      status: HttpStatus.OK,
      message: 'Admin fetched successfully',
      data: admin,
    };
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  async update(
    @Param('id') id: string,
    @Body() body: UpdateAdminDto,
    @Req() req: JwtRequest,
  ) {
    const loggedInAdminId = req.user?.sub;

    // Hanya bisa update diri sendiri
    if (loggedInAdminId !== Number(id)) {
      throw new BadRequestException('You can only update your own profile');
    }

    const admin = await this.adminService.update(Number(id), body);
    return {
      status: HttpStatus.OK,
      message: 'Admin updated successfully',
      data: admin,
    };
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  async delete(
    @Param('id') id: string,
    @Req() req: JwtRequest,
  ) {
    const loggedInAdminId = req.user?.sub;

    if (loggedInAdminId === Number(id)) {
      throw new BadRequestException('You cannot delete yourself');
    }

    const admin = await this.adminService.delete(Number(id));
    return {
      status: HttpStatus.OK,
      message: 'Admin deleted successfully',
      data: admin,
    };
  }
}
