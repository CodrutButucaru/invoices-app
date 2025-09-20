import { Controller, Get, Param, ParseIntPipe, Req, UseGuards, Query } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { InvoicesService } from './invoices.service';

@UseGuards(AuthGuard('jwt'))
@Controller('invoices')
export class InvoicesController {
  constructor(private invoicesService: InvoicesService) {}

  @Get()
  async findAll(@Query('page') page = 1,
                @Query('pageSize') pageSize = 10,
                @Req() req: any) {
    const userId = req.user.sub; 
    const [data, total] = await this.invoicesService.findAll(userId, page, pageSize);
    return { data, meta: { page, pageSize, total, pages: Math.ceil(total / pageSize) } };
  }

  @Get(':id')
  detail(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    return this.invoicesService.findOneForUser(id, req.user.sub);
  }
}
