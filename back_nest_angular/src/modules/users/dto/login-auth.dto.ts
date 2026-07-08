import   { IsNotEmpty, IsEmail ,MaxLength,MinLength, Matches} from "class-validator";
import { User } from "../../auth/interfaces/user.interfaces";

export class LoginAuthDto {
  @IsNotEmpty()
  @Matches(/^\d{10}$/, { message: 'cedula debe tener exactamente 10 dígitos' })
  cedula: string;      // en lugar de email
  @IsNotEmpty()
  @IsEmail()
  correo: string;      // en lugar de email
  @MinLength(12)
  @MaxLength(12)
  @Matches(/^\d{12}$/, { message: 'password debe tener exactamente 12 dígitos' })
  password?: string;   // si necesitas autenticación

}