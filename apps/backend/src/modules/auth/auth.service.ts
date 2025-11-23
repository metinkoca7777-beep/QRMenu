import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthService {
  login(body: any) {
    return { token: 'demo-jwt', user: { email: body.email } };
  }

  register(body: any) {
    return { id: 'user_1', ...body };
  }

  guest() {
    return { token: 'guest-token', guest: true };
  }
}
