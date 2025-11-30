import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Param,
  Body,
  UseGuards,
  HttpStatus,
} from '@nestjs/common';
import { EmployeeService } from './employee.service';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import { JwtAuthGuard } from 'src/common/jwt-auth.guard';

@Controller('employee')
@UseGuards(JwtAuthGuard)
export class EmployeeController {
  constructor(private readonly employeeService: EmployeeService) {}

  @Post()
  async create(@Body() dto: CreateEmployeeDto) {
    const employee = await this.employeeService.create(dto);
    return {
      status: HttpStatus.CREATED,
      message: 'Employee created successfully',
      data: employee,
    };
  }

  @Get()
  async findAll() {
    const employees = await this.employeeService.findAll();
    return {
      status: HttpStatus.OK,
      message: 'Employees fetched successfully',
      data: employees,
    };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const employee = await this.employeeService.findOne(Number(id));

    return {
      status: HttpStatus.OK,
      message: 'Employee fetched successfully',
      data: employee,
    };
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateEmployeeDto
  ) {
    const employee = await this.employeeService.update(Number(id), dto);

    return {
      status: HttpStatus.OK,
      message: 'Employee updated successfully',
      data: employee,
    };
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const employee = await this.employeeService.remove(Number(id));
    
    return {
      status: HttpStatus.OK,
      message: 'Employee deleted successfully',
      data: employee,
    };
  }
}
