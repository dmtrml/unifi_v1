import { Injectable } from '@nestjs/common';
import { Category } from '@unifi/types';
import { categories } from '../data/mock-data';

@Injectable()
export class CategoriesService {
  findAll(): Category[] {
    return categories;
  }
}
