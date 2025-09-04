import { Body, Controller, Get, Post } from '@nestjs/common'
import { BigpayService } from './bigpay.service'
import { EncrptedDataDto } from './dto/request.dto'

@Controller()
export class BigpayController {
  constructor(private readonly bigpayService: BigpayService) {}

  @Post('orders/load-info')
  loadOrderInfo(@Body() encrptedDataDto: EncrptedDataDto) {
    return this.bigpayService.getOrderInfo(encrptedDataDto.data)
  }
  @Post('bank/deposits/load-order-info')
  loadBankOrderInfo(@Body() encrptedDataDto: EncrptedDataDto) {
    return this.bigpayService.getOrderInfo(encrptedDataDto.data)
  }

  @Post('card/deposits/load-order-info')
  loadCardOrderInfo(@Body() encrptedDataDto: EncrptedDataDto) {
    return this.bigpayService.getCardOrderInfo(encrptedDataDto.data)
  }

  @Post('card/deposits/create-order')
  createCardOrderInfo(@Body() encrptedDataDto: EncrptedDataDto) {
    return this.bigpayService.createCardOrder(encrptedDataDto.data)
  }

  @Post('virtual/deposits/load-order-info')
  loadVirtualOrderInfo(@Body() encrptedDataDto: EncrptedDataDto) {
    return this.bigpayService.getVirtualOrderInfo(encrptedDataDto.data)
  }

  @Post('virtual-transaction/load-transaction-info')
  loadVirtualTransactionInfo(@Body() encrptedDataDto: EncrptedDataDto) {
    return this.bigpayService.getVirtualTransactionInfo(encrptedDataDto.data)
  }

  // Health Check
  @Get('health-check')
  healthCheck() {
    return 'OK'
  }
}
