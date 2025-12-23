import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class ExternalApiService {

    async callApi(url: string) {
        if (!url) {
            throw new Error('API URL is empty or undefined');
        }

        // Validate URL format
        try {
            new URL(url);
        } catch (error) {
            throw new Error(`Invalid API URL format: "${url}". Please check your Google Sheet data.`);
        }

        if (url.includes('api.dinommo.com')) {
            return this.callDinommo(url);
        }

        if (url.includes('sms222.us')) {
            return this.callSms222(url);
        }

        // Fallback: Call any other API generically
        console.warn(`Unknown API provider for URL: ${url}. Using generic handler.`);
        return this.callGeneric(url);
    }

    // ===== GENERIC HANDLER (for unknown providers) =====
    private async callGeneric(url: string) {
        const res = await axios.get(url, {
            timeout: 15000,
        });

        if (res.status < 200 || res.status >= 300) {
            throw new Error(`Generic API error ${res.status} for ${url}`);
        }

        return {
            provider: 'generic',
            url: url,
            data: res.data,
        };
    }

    // ===== DINOMMO =====
    private async callDinommo(url: string) {
        const res = await axios.get(url, {
            timeout: 15000,
        });

        // Axios throws on error status codes by default
        if (res.status < 200 || res.status >= 300) {
            throw new Error(`Dinommo API error ${res.status}`);
        }

        return {
            provider: 'dinommo',
            data: res.data,
        };
    }

    // ===== SMS222 =====
    private async callSms222(url: string) {
        const res = await axios.get(url, {
            timeout: 15000,
        });

        // Axios throws on error status codes by default
        if (res.status < 200 || res.status >= 300) {
            throw new Error(`Sms222 API error ${res.status}`);
        }

        const text = res.data;

        return {
            provider: 'sms222',
            raw: text,
        };
    }
}
