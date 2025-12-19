import { Controller, Get, Query } from '@nestjs/common';
import { SheetService } from './sheet.service';
import { ExternalApiService } from './external-api.service';

@Controller('lookup')
export class SheetController {
    constructor(
        private readonly sheetService: SheetService,
        private readonly externalApi: ExternalApiService,
    ) { }

    @Get()
    async lookup(@Query('phone') phone: string) {
        if (!phone) {
            return { error: 'phone is required' };
        }

        // 1. Tìm trong Google Sheet
        const record = await this.sheetService.findByPhone(phone);

        if (!record) {
            return { found: false, message: 'Phone not found' };
        }

        if (!record.api) {
            return { found: true, message: 'No API for this phone', record };
        }

        // 2. Gọi API tương ứng
        const apiResult = await this.externalApi.callApi(record.api);

        return {
            found: true,
            phone: record.phone,
            status: record.status,
            datetime: record.datetime,
            apiResult,
        };
    }
}
