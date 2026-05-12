import { DashboardQueries } from "../../services/dashboard";

const dashboard = new DashboardQueries()

describe('Dashboard Queries Services', () => {
    it('should have topFiveProducts method', () => {
        expect(dashboard.topFiveProducts).toBeDefined();
    });
});