import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { OrdersService } from './orders.service.js';
import {
  createOrderSchema,
  updateOrderSchema,
  orderIdSchema,
  type CreateOrder,
  type UpdateOrder,
} from './orders.schemas.js';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  create(@Body({ schema: createOrderSchema }) createOrderDto: CreateOrder) {
    return this.ordersService.create(createOrderDto);
  }

  @Get()
  findAll() {
    return this.ordersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', { schema: orderIdSchema }) id: number) {
    return this.ordersService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', { schema: orderIdSchema }) id: number,
    @Body({ schema: updateOrderSchema }) updateOrderDto: UpdateOrder,
  ) {
    return this.ordersService.update(id, updateOrderDto);
  }

  @Delete(':id')
  remove(@Param('id', { schema: orderIdSchema }) id: number) {
    return this.ordersService.remove(id);
  }
}
