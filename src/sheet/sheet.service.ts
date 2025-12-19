import { Injectable } from '@nestjs/common';
import { google } from 'googleapis';

@Injectable()
export class SheetService {
    private sheets;

    constructor() {
        const auth = new google.auth.GoogleAuth({
            keyFile: 'service-account.json',
            scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
        });

        this.sheets = google.sheets({ version: 'v4', auth });
    }

    async getAllRows() {
        const res = await this.sheets.spreadsheets.values.get({
            spreadsheetId: process.env.GOOGLE_SHEET_ID,
            range: process.env.GOOGLE_SHEET_RANGE,
        });

        return res.data.values || [];
    }

    async findByPhone(phone: string): Promise<SheetRecord | null> {
        const rows = await this.getAllRows();
        if (rows.length < 2) return null;

        const headers = rows[0];        // phone, api, datetime, status
        const dataRows = rows.slice(1);

        const row = dataRows.find(r => r[0] === phone);
        if (!row) return null;

        const result: any = {};
        headers.forEach((h, i) => {
            result[h] = row[i] ?? null;
        });

        return result as SheetRecord;
    }
}

export interface SheetRecord {
    phone: string;
    api: string;
    datetime: string;
    status: string;
    [key: string]: any;
}
