import { Module } from '@nestjs/common'
import { BigpayController } from './bigpay.controller'
import { BigpayService } from './bigpay.service'

@Module({
  imports: [],
  controllers: [BigpayController],
  providers: [BigpayService]
})
export class BigpayModule {}
