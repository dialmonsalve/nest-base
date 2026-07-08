import {  IsString } from 'class-validator';

export default class SerialMinified {
  @IsString() serialNumber!: string;
}
