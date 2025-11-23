import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly service: AuthService) {}

  @Post('login')
  login(@Body() body: any) {
    return this.service.login(body);
  }

  @Post('register')
  register(@Body() body: any) {
    return this.service.register(body);
  }

  @Post('guest')
  guest() {
    return this.service.guest();
  }
}
