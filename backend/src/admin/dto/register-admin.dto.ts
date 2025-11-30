import {
  IsString,
  IsEmail,
  MinLength,
  MaxLength,
  IsDate,
  IsEnum,
} from 'class-validator';
import { Type } from 'class-transformer';
import { Gender } from '@prisma/client';

export class RegisterAdminDto {
  @IsString() @MinLength(1) @MaxLength(20)
  firstName: string;

  @IsString() @MinLength(1) @MaxLength(20)
  lastName: string;

  @IsEmail()
  email: string;

  @Type(() => Date) @IsDate()
  birthDate: Date;

  @IsEnum(Gender)
  gender: Gender;

  @IsString() @MinLength(6)
  password: string;
}
