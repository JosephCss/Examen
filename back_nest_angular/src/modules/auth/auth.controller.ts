import { Controller, Post, Body, Get, UseGuards, Request } from '@nestjs/common';
import { RegisterAuthDto } from '../users/dto/register-auth.dto';
import { LoginAuthDto } from '../users/dto/login-auth.dto';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './guards/jwt-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  
  @Post('register')
  registerUser(@Body()userObj:RegisterAuthDto) {
   console.log(userObj);
   return userObj;
  }
  @Post('login')
  login(@Body() credenciales:LoginAuthDto) {
    return this.authService.login(credenciales);   
  }
  
  @UseGuards(JwtAuthGuard)
  @Get()
  findAll() {
    return this.authService.findAll();
  }
}
