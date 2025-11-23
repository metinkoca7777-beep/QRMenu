import { Injectable } from '@nestjs/common';
import { spinReward } from '@qmenu/utils/loyalty';

@Injectable()
export class SpinService {
  private rewards = [] as any[];

  spin() {
    const reward = spinReward();
    this.rewards.push(reward);
    return reward;
  }

  rewards() {
    return this.rewards;
  }
}
