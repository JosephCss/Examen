import { PartialType } from '@nestjs/mapped-types';
import { LoginAuthDto } from './login-auth.dto';
import { IsNotEmpty, Matches } from 'class-validator';
 
export class RegisterAuthDto {
  @IsNotEmpty()
  @Matches(/^\d{10}$/, { message: 'cedula debe tener exactamente 10 dígitos' })
  cedula: string;
  @IsNotEmpty()
  correo: string;
  @IsNotEmpty()
  @Matches(/^\d{12}$/, { message: 'password debe tener exactamente 12 dígitos' })
  password: string;
}