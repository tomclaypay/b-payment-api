import { Module } from '@nestjs/common'
import { loadConfig } from '@/config'
import { BigpayModule } from './modules/aggregators/bigpay/bigpay.module'

@Module({
  imports: [loadConfig(), BigpayModule     ]
})
export class AppModule {}
