import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductsService {
  private products = [
    { id: 'p1', categoryId: '1', name: 'Ottoman Kebab', desc: 'Charcoal grilled', price: 18, images: [] }
  ];

  list(categoryId?: string) {
    return categoryId ? this.products.filter((p) => p.categoryId === categoryId) : this.products;
  }

  get(id: string) {
    return this.products.find((p) => p.id === id) ?? null;
  }

  create(body: any) {
    const product = { id: Date.now().toString(), ...body };
    this.products.push(product);
    return product;
  }

  update(id: string, body: any) {
    return { id, ...body };
  }

  remove(id: string) {
    this.products = this.products.filter((p) => p.id !== id);
    return { deleted: true };
  }
}
