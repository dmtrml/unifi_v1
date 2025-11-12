import { Injectable, NotFoundException } from '@nestjs/common';
import { Account } from '@unifi/types';
import { accounts } from '../data/mock-data';

@Injectable()
export class AccountsService {
  findAll(): Account[] {
    return accounts;
  }

  findOne(id: string): Account {
    const account = accounts.find((item) => item.id === id);
    if (!account) {
      throw new NotFoundException(`Account ${id} not found`);
    }
    return account;
  }
}
