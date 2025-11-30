import {
  IsString,
  IsEmail,
  MinLength,
  MaxLength,
  IsDate,
  IsEnum,
  IsOptional
} from 'class-validator';
import { Type } from 'class-transformer';
import { Gender } from '@prisma/client';

export class UpdateAdminDto {
  @IsOptional() @IsString() @MinLength(1) @MaxLength(20)
  firstName?: string;

  @IsOptional() @IsString() @MinLength(1) @MaxLength(20)
  lastName?: string;

  @IsOptional() @IsEmail()
  email?: string;

  @IsOptional() @Type(() => Date) @IsDate()
  birthDate?: Date;

  @IsOptional() @IsEnum(Gender)
  gender?: Gender;

  @IsOptional() @IsString() @MinLength(6)
  password?: string;
}
