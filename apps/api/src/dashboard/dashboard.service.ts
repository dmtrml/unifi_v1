import { Injectable } from '@nestjs/common';
import { DashboardResponse } from '@unifi/types';
import { buildDashboardOverview, budgets } from '../data/mock-data';

@Injectable()
export class DashboardService {
  getOverview(): DashboardResponse {
    return {
      overview: buildDashboardOverview(),
      budgets,
    };
  }
}
