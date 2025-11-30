import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Param,
  Body,
  UseGuards,
  HttpStatus
} from '@nestjs/common';
import { LeaveService } from './leave.service';
import { CreateLeaveDto } from './dto/create-leave.dto';
import { UpdateLeaveDto } from './dto/update-leave.dto';
import { JwtAuthGuard } from 'src/common/jwt-auth.guard';

@Controller('leave')
@UseGuards(JwtAuthGuard)
export class LeaveController {
  constructor(private readonly leaveService: LeaveService) {}

  @Post()
  async create(@Body() dto: CreateLeaveDto) {
    const leave = await this.leaveService.create(dto);

    return {
      status: HttpStatus.CREATED,
      message: 'Leave created successfully',
      data: leave,
    };
  }

  @Get()
  async findAll() {
    const leaves = await this.leaveService.findAll();

    return {
      status: HttpStatus.OK,
      message: 'Leaves fetched successfully',
      data: leaves,
    };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const leave = await this.leaveService.findOne(Number(id));

    return {
      status: HttpStatus.OK,
      message: 'Leave fetched successfully',
      data: leave,
    };
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateLeaveDto) {
    const leave = await this.leaveService.update(Number(id), dto);

    return {
      status: HttpStatus.OK,
      message: 'Leave updated successfully',
      data: leave,
    };
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const leave = await this.leaveService.remove(Number(id));

    return {
      status: HttpStatus.OK,
      message: 'Leave deleted successfully',
      data: leave,
    };
  }
}
