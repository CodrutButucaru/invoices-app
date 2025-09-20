import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class InvoicesService {
  constructor(private prisma: PrismaService) {}

  async findAll(userId: number, page: number, pageSize: number) {
    const skip = (page - 1) * pageSize;
    const take = pageSize;

    const [data, total] = await this.prisma.$transaction([
      this.prisma.invoice.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
        skip,
        take,
      }),
      this.prisma.invoice.count({ where: { userId } }),
    ]);

    return [data, total] as const;
  }

  findAllForUser(userId: number) {
    return this.prisma.invoice.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOneForUser(id: number, userId: number) {
    const inv = await this.prisma.invoice.findFirst({
      where: { id, userId },
    });
    if (!inv) throw new NotFoundException('Invoice not found');
    return inv;
  }
}
