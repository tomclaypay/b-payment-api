import { generateKeypair, rsaDecrypt } from '@/utils/crypto'
import {
  HttpException,
  HttpStatus,
  Injectable,
  OnModuleInit
} from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { AES, enc } from 'crypto-js'
import fetch from 'node-fetch'

@Injectable()
export class BigpayService implements OnModuleInit {
  constructor(private readonly configService: ConfigService) {}

  private decryptKey = ''
  private privateKey = ''
  private merchantIds = []
  private merchantUrls = []

  async onModuleInit() {
    this.decryptKey = this.configService.get('DECRYPT_KEY')
    this.privateKey = this.configService.get('PRIVATE_KEY')
    this.merchantIds = this.configService.get('MERCHANT_IDS').split(',')
    this.merchantUrls = this.configService.get('MERCHANT_URLS').split(',')
    console.log(this.decryptKey, this.merchantIds, this.merchantUrls)

    // await this.getOrderInfo('U2FsdGVkX18PQKxPcVaKF98sNNVtAvQMaEvWat33gvU%3D')
  }

  async getOrderInfo(encryptedData: string) {
    try {
      const decryptedData = AES.decrypt(
        decodeURIComponent(encryptedData),
        this.decryptKey
      )
        .toString(enc.Utf8)
        .split(',')
      console.log('decryptedData', decryptedData)

      const merchantId = decryptedData[0]
      const orderCode = decryptedData[1]

      if (!this.merchantIds.includes(merchantId)) {
        throw new HttpException('Invalid merchant', HttpStatus.BAD_REQUEST)
      }

      const merchantIndex = this.merchantIds.indexOf(merchantId)
      const merchantUrl = this.merchantUrls[merchantIndex]
      let url = `https://${this.merchantUrls[merchantIndex]}.ondigitalocean.app/internals/orders/load-info`
      if(merchantUrl.includes('onrender')) {
       url = `https://${merchantUrl}/internals/orders/load-info`
      }

      const bodyData = {
        merchantId,
        orderCode
      }
      const resData = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(bodyData)
      })

      const orderData = await resData.json()
      return orderData
    } catch (error) {
      console.log(error)
      throw error
    }
  }

  async getCardOrderInfo(encryptedData: string) {
    try {
      const decryptedData = AES.decrypt(
        decodeURIComponent(encryptedData),
        this.decryptKey
      )
        .toString(enc.Utf8)
        .split(',')
      const merchantId = decryptedData[0]
      const orderCode = decryptedData[1]

      if (!this.merchantIds.includes(merchantId)) {
        throw new HttpException('Invalid merchant', HttpStatus.BAD_REQUEST)
      }

      const merchantIndex = this.merchantIds.indexOf(merchantId)
      const merchantUrl = this.merchantUrls[merchantIndex]
      let url = `https://${this.merchantUrls[merchantIndex]}.ondigitalocean.app/internals/card/deposits/load-order-info`
      if(merchantUrl.includes('onrender')) {
       url = `https://${merchantUrl}/internals/card/deposits/load-order-info`
      }
      const bodyData = {
        merchantId,
        orderCode
      }
      const resData = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(bodyData)
      })

      const orderData = await resData.json()
      return orderData
    } catch (error) {
      console.log(error)
      throw error
    }
  }

  async createCardOrder(encryptedData: string) {
    try {
      console.log('encryptedData', encryptedData)
      console.log('privateKey', this.privateKey)
      const decryptedDataString = await rsaDecrypt(
        this.privateKey,
        encryptedData
      )

      const decryptedData = JSON.parse(decryptedDataString)
      console.log(decryptedData)

      const hashId = decryptedData.hashId
      const decryptedHashId = AES.decrypt(
        decodeURIComponent(hashId),
        this.decryptKey
      )
        .toString(enc.Utf8)
        .split(',')

      const merchantId = decryptedHashId[0]
      const orderCode = decryptedHashId[1]
      const paymentMethodCode = decryptedData.paymentMethodCode
      const fullname = decryptedData.fullname
      const email = decryptedData.email
      const mobile = decryptedData.mobile
      const address = decryptedData.address

      if (!this.merchantIds.includes(merchantId)) {
        throw new HttpException('Invalid merchant', HttpStatus.BAD_REQUEST)
      }

      const merchantIndex = this.merchantIds.indexOf(merchantId)
      const merchantUrl = this.merchantUrls[merchantIndex]
      let url = `https://${this.merchantUrls[merchantIndex]}.ondigitalocean.app/internals/card/deposits/create-card-order`
      if(merchantUrl.includes('onrender')) {
       url = `https://${merchantUrl}/internals/card/deposits/create-card-order`
      }
      const bodyData = {
        merchantId,
        orderCode,
        paymentMethodCode,
        fullname,
        email,
        mobile,
        address
      }
      console.log(bodyData)

      const resData = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(bodyData)
      })

      const orderData = await resData.json()
      return orderData
    } catch (error) {
      console.log(error)
      throw error
    }
  }

  async getVirtualOrderInfo(encryptedData: string) {
    try {
      const decryptedData = AES.decrypt(
        decodeURIComponent(encryptedData),
        this.decryptKey
      )
        .toString(enc.Utf8)
        .split(',')
      const merchantId = decryptedData[0]
      const orderCode = decryptedData[1]

      if (!this.merchantIds.includes(merchantId)) {
        throw new HttpException('Not found', HttpStatus.NOT_FOUND)
      }

      const merchantIndex = this.merchantIds.indexOf(merchantId)
      const merchantUrl = this.merchantUrls[merchantIndex]
     let url = `https://${this.merchantUrls[merchantIndex]}.ondigitalocean.app/internals/virtual/deposits/load-order-info`
      if(merchantUrl.includes('onrender')) {
       url = `https://${merchantUrl}/internals/virtual/deposits/load-order-info`
      }
      

      const bodyData = {
        merchantId,
        orderCode
      }
      const resData = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(bodyData)
      })

      const orderData = await resData.json()
      return orderData
    } catch (error) {
      console.log(error)
      throw error
    }
  }

  async getVirtualTransactionInfo(encryptedData: string) {
    try {
      const decryptedData = AES.decrypt(
        decodeURIComponent(encryptedData),
        this.decryptKey
      )
        .toString(enc.Utf8)
        .split(',')
      const merchantId = decryptedData[0]
      const transactionId = decryptedData[1]

      if (!this.merchantIds.includes(merchantId)) {
        throw new HttpException('Not found', HttpStatus.NOT_FOUND)
      }

      const merchantIndex = this.merchantIds.indexOf(merchantId)
      const merchantUrl = this.merchantUrls[merchantIndex]
      let url = `https://${this.merchantUrls[merchantIndex]}.ondigitalocean.app/internals/virtual/virtual-transactions/load-order-info`
      if(merchantUrl.includes('onrender')) {
       url = `https://${merchantUrl}/internals/virtual/virtual-transactions/load-order-info`
      }
      

      const bodyData = {
        merchantId,
        transactionId
      }
      const resData = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(bodyData)
      })

      const virtualTransactionData = await resData.json()
      return virtualTransactionData
    } catch (error) {
      console.log(error)
      throw error
    }
  }
}
