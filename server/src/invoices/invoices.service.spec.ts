import { InvoicesService } from './invoices.service';

describe('InvoicesService (unit)', () => {
  it('calculates skip/take correctly for pagination', async () => {
    const mockPrisma = {
      invoice: {
        findMany: jest.fn().mockResolvedValue([{ id: 11 }]),
        count: jest.fn().mockResolvedValue(100),
      },
      $transaction: jest.fn(async (promises: any[]) => Promise.all(promises)),
    };

    const svc = new InvoicesService(mockPrisma as any);

    const [data, total] = await svc.findAll(1, 2, 10);

    expect(mockPrisma.invoice.findMany).toHaveBeenCalledWith(
      expect.objectContaining({ skip: 10, take: 10 })
    );

    expect(total).toBe(100);
    expect(Array.isArray(data)).toBe(true);
    expect(data[0].id).toBe(11);

    expect(mockPrisma.$transaction).toHaveBeenCalledTimes(1);
  });
});
