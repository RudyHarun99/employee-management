import { Gender } from '@prisma/client';

export class RegisterAdminRequest {
  firstName: string;
  lastName: string;
  email: string;
  birthDate: Date;
  gender: Gender;
  password: string;
}

export class LoginAdminRequest {
  email: string;
  password: string;
}

export class UpdateAdminRequest {
  firstName?: string;
  lastName?: string;
  email?: string;
  birthDate?: Date;
  gender?: Gender;
  password?: string;
}

export class AdminResponse {
  firstName?: string;
  lastName?: string;
  email: string;
  birthDate?: Date;
  gender?: Gender;
  password?: string;
  token?: string;
}