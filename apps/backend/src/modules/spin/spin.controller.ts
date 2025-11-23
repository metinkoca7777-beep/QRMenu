import { Controller, Get, Post } from '@nestjs/common';
import { SpinService } from './spin.service';

@Controller()
export class SpinController {
  constructor(private readonly service: SpinService) {}

  @Post('spin')
  spin() {
    return this.service.spin();
  }

  @Get('rewards/user')
  rewards() {
    return this.service.rewards();
  }
}
