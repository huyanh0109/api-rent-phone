import { Injectable } from '@nestjs/common';

@Injectable()
export class ExternalApiService {
    async callApi(url: string) {
        const controller = new AbortController();
        // 1. Set a timer to abort the request after 15 seconds
        const timeoutId = setTimeout(() => controller.abort(), 15000);

        try {
            const res = await fetch(url, {
                method: 'GET',
                // 2. Pass the signal to fetch
                signal: controller.signal,
                // Remove 'timeout' property if you added it here
            });

            if (!res.ok) {
                throw new Error(`External API error: ${res.status}`);
            }

            return await res.json();
        } finally {
            // 3. Clear the timeout to prevent memory leaks if the request completes early
            clearTimeout(timeoutId);
        }
    }
}