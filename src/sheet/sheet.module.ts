import { Module } from '@nestjs/common';
import { SheetService } from './sheet.service';
import { SheetController } from './sheet.controller';
import { ExternalApiService } from './external-api.service';

@Module({
    controllers: [SheetController],
    providers: [SheetService, ExternalApiService],
})
export class SheetModule { }
