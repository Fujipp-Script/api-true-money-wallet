"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VoucherMock = void 0;
class VoucherMock {
    async checkVoucher(giftUrl) {
        return { valid: giftUrl.includes('campaign'), issuer: 'MockIssuer', remaining: 1 };
    }
    async redeem({ phone, giftUrl }) {
        if (!giftUrl.includes('campaign'))
            throw new Error('Invalid gift URL');
        return { amount: 25.0, currency: 'THB', issuer: 'MockIssuer', reference: `mock-${phone.slice(-4)}` };
    }
}
exports.VoucherMock = VoucherMock;
