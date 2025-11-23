import { Injectable } from '@nestjs/common';

const demo = [{ id: '1', name: 'Alemdar Restaurant', address: 'Sultanahmet, Istanbul', phone: '+90 212 555 0000' }];

@Injectable()
export class RestaurantsService {
  list() {
    return demo;
  }
  create(body: any) {
    return { id: Date.now().toString(), ...body };
  }
  get(id: string) {
    return demo.find((r) => r.id === id) ?? null;
  }
  update(id: string, body: any) {
    return { id, ...body };
  }
}
