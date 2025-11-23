import { Injectable } from '@nestjs/common';

@Injectable()
export class CategoriesService {
  private categories = [
    { id: '1', restaurantId: '1', name: 'Starters', order: 1 },
    { id: '2', restaurantId: '1', name: 'Mains', order: 2 }
  ];

  list(restaurantId?: string) {
    return restaurantId ? this.categories.filter((c) => c.restaurantId === restaurantId) : this.categories;
  }

  create(body: any) {
    const category = { id: Date.now().toString(), ...body };
    this.categories.push(category);
    return category;
  }

  update(id: string, body: any) {
    return { id, ...body };
  }

  remove(id: string) {
    this.categories = this.categories.filter((c) => c.id !== id);
    return { deleted: true };
  }
}
