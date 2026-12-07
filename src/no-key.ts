/**
 * Result for runs started without a Scrappey API key.
 *
 * Apify's automated Store tests and first-time "Try for free" runs use the
 * default input, which has no API key. Instead of failing those runs, the
 * Actor saves one dataset item that explains how to get a free key.
 */

export const GET_KEY_URL = 'https://scrappey.com';

export interface NoKeyResult {
    url: string;
    cmd: string;
    verified: false;
    status: 'api_key_required';
    message: string;
    getApiKeyUrl: string;
    nextSteps: string[];
    timestamp: string;
}

export function buildNoKeyResult(url: string, cmd: string, now: Date = new Date()): NoKeyResult {
    return {
        url,
        cmd,
        verified: false,
        status: 'api_key_required',
        message: 'No Scrappey API key was provided, so no request was made. Create a free account at '
            + `${GET_KEY_URL} (no credit card) to get a key,`
            + ' then paste it into the "Scrappey API Key" input and run again.',
        getApiKeyUrl: GET_KEY_URL,
        nextSteps: [
            'Sign up for free at https://scrappey.com',
            'Copy your API key from https://app.scrappey.com',
            'Paste it into the "Scrappey API Key" field of this Actor and click Start',
        ],
        timestamp: now.toISOString(),
    };
}

export function hasApiKey(key: unknown): key is string {
    return typeof key === 'string' && key.trim().length > 0;
}
