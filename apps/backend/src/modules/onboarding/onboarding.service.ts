import { Injectable } from '@nestjs/common';

@Injectable()
export class OnboardingService {
  start(body: any) {
    return { onboardingId: Date.now().toString(), ...body };
  }

  step(body: any) {
    return { status: 'ok', ...body };
  }
}
