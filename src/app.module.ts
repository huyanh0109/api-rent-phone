import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { SheetModule } from './sheet/sheet.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    SheetModule, // ✅ PHẢI CÓ DÒNG NÀY
  ],
})
export class AppModule { }
