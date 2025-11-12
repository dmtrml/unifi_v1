import { Injectable } from '@nestjs/common';
import { Transaction, TransactionDirection } from '@unifi/types';
import { transactions } from '../data/mock-data';

export interface TransactionFilters {
  accountId?: string;
  direction?: TransactionDirection;
  limit?: number;
}

@Injectable()
export class TransactionsService {
  findAll(filters: TransactionFilters = {}): Transaction[] {
    const { accountId, direction, limit } = filters;
    let result = [...transactions].sort(
      (a, b) =>
        new Date(b.occurredAt).getTime() - new Date(a.occurredAt).getTime(),
    );

    if (accountId) {
      result = result.filter((txn) => txn.accountId === accountId);
    }

    if (direction) {
      result = result.filter((txn) => txn.direction === direction);
    }

    if (limit) {
      result = result.slice(0, limit);
    }

    return result;
  }
}
