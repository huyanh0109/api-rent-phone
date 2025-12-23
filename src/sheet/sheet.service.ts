import { Injectable } from '@nestjs/common';
import { google } from 'googleapis';
import * as path from 'path';

@Injectable()
export class SheetService {
    private sheets: any;

    constructor() {
        // Use the service account JSON file directly
        const keyFilePath = path.join(process.cwd(), 'service-account.json');

        const auth = new google.auth.GoogleAuth({
            keyFile: keyFilePath,
            scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
        });

        this.sheets = google.sheets({ version: 'v4', auth });
    }

    async getRows() {
        const sheetId = process.env.GOOGLE_SHEET_ID;
        if (!sheetId) {
            throw new Error('GOOGLE_SHEET_ID not found');
        }

        const res = await this.sheets.spreadsheets.values.get({
            spreadsheetId: sheetId,
            range: 'RentPhone',
        });

        return res.data.values ?? [];
    }

    async findByPhone(phone: string) {
        const rows = await this.getRows();
        if (rows.length <= 1) return null;

        const data = rows.slice(1);
        const row = data.find(r => r[0] === phone);

        if (!row) return null;

        return {
            phone: row[0],
            api: row[1],
            datetime: row[2],
            status: row[3],
        };
    }
}
