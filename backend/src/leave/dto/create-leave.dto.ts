import { Type } from 'class-transformer';
import {
  IsString,
  IsInt,
  IsDate,
} from 'class-validator';

export class CreateLeaveDto {
  @IsString()
  reason: string;

  @IsDate()
  @Type(() => Date)
  startDate: Date;

  @IsDate()
  @Type(() => Date)
  endDate: Date;

  @IsInt()
  employeeId: number;
}
