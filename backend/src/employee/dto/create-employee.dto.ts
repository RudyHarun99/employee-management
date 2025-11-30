import {
  IsString,
  IsEmail,
  IsOptional,
  IsEnum,
  Length,
} from 'class-validator';
import { Gender } from '@prisma/client';

export class CreateEmployeeDto {
  @IsString()
  @Length(1, 20)
  firstName: string;

  @IsOptional()
  @IsString()
  @Length(1, 20)
  lastName?: string;

  @IsEmail()
  email: string;

  @IsString()
  @Length(1, 20)
  phoneNumber: string;

  @IsString()
  address: string;

  @IsEnum(Gender)
  gender: Gender;
}
