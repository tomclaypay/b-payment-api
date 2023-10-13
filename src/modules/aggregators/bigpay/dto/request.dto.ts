import { IsNotEmpty, IsString } from 'class-validator'

export class EncrptedDataDto {
  @IsString()
  @IsNotEmpty()
  data: string
}
