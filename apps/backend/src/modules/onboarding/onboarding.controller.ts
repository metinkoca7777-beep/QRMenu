import { Body, Controller, Post } from '@nestjs/common';
import { OnboardingService } from './onboarding.service';

@Controller('onboarding')
export class OnboardingController {
  constructor(private readonly service: OnboardingService) {}

  @Post('start')
  start(@Body() body: any) {
    return this.service.start(body);
  }

  @Post('step')
  step(@Body() body: any) {
    return this.service.step(body);
  }
}
