import * as Joi from 'joi'

export const validationOptions = {
  abortEarly: true,
  allowUnknown: true
}

export const validationSchema = Joi.object({
  NODE_ENV: Joi.string()
    .trim()
    .valid('development', 'testing', 'staging', 'production')
    .default('development'),
  DECRYPT_KEY: Joi.string().trim().empty(false).required(),
  MERCHANT_IDS: Joi.string().trim().empty(false).required(),
  MERCHANT_URLS: Joi.string().trim().empty(false).required()
})
