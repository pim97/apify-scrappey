import { describe, it, expect } from 'vitest';
import { buildNoKeyResult, hasApiKey, GET_KEY_URL } from './no-key.js';

describe('hasApiKey', () => {
    it('rejects missing, empty and whitespace keys', () => {
        expect(hasApiKey(undefined)).toBe(false);
        expect(hasApiKey(null)).toBe(false);
        expect(hasApiKey('')).toBe(false);
        expect(hasApiKey('   ')).toBe(false);
        expect(hasApiKey(123)).toBe(false);
    });

    it('accepts a non-empty key', () => {
        expect(hasApiKey('abc123')).toBe(true);
    });
});

describe('buildNoKeyResult', () => {
    it('returns a dataset item with the schema-required fields and instructions', () => {
        const now = new Date('2026-12-07T10:00:00.000Z');
        const r = buildNoKeyResult('https://httpbin.rs/get', 'request.get', now);
        expect(r).toMatchObject({
            url: 'https://httpbin.rs/get',
            cmd: 'request.get',
            verified: false,
            status: 'api_key_required',
            getApiKeyUrl: GET_KEY_URL,
            timestamp: '2026-12-07T10:00:00.000Z',
        });
        expect(r.message).toContain('scrappey.com');
        expect(r.nextSteps.length).toBeGreaterThan(0);
    });
});
