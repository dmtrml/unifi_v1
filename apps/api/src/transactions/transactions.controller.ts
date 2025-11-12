import { Controller, Get, Query } from '@nestjs/common';
import type { TransactionDirection } from '@unifi/types';
import { TransactionsService } from './transactions.service';

@Controller('transactions')
export class TransactionsController {
  constructor(private readonly transactionsService: TransactionsService) {}

  @Get()
  findAll(
    @Query('accountId') accountId?: string,
    @Query('direction') direction?: TransactionDirection,
    @Query('limit') limit?: string,
  ) {
    const parsedLimit = limit ? Number(limit) : undefined;
    return this.transactionsService.findAll({
      accountId,
      direction,
      limit: Number.isFinite(parsedLimit) ? parsedLimit : undefined,
    });
  }
}
