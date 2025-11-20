"use strict";
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _VoucherTrueWallet_instances, _VoucherTrueWallet_fetchJson;
Object.defineProperty(exports, "__esModule", { value: true });
exports.VoucherTrueWallet = void 0;
function parseLinkFromGiftUrl(giftUrl) {
    const u = new URL(giftUrl);
    const v = u.searchParams.get('v');
    if (!v)
        throw new Error('Invalid gift_url: missing v param');
    return v;
}
function msTimeoutAbort(ms) {
    const ac = new AbortController();
    const id = setTimeout(() => ac.abort(), ms);
    return { signal: ac.signal, done: () => clearTimeout(id) };
}
class VoucherTrueWallet {
    constructor() {
        _VoucherTrueWallet_instances.add(this);
        //   private readonly cookie = process.env.TW_AUTH_COOKIE || ''; 
        this.ua = process.env.TW_USER_AGENT || 'tmn-redeemer/1.0';
        this.timeout = parseInt(process.env.TW_TIMEOUT_MS ?? '12000', 10);
    }
    async checkVoucher(giftUrl, phone) {
        const link = parseLinkFromGiftUrl(giftUrl);
        const qs = phone ? `?mobile=${encodeURIComponent(phone)}` : '';
        const url = `https://gift.truemoney.com/campaign/vouchers/${link}/verify${qs}`;
        const { signal, done } = msTimeoutAbort(this.timeout);
        try {
            const res = await fetch(url, {
                method: 'GET',
                headers: {
                    'User-Agent': this.ua,
                    //   ...(this.cookie ? { 'Cookie': this.cookie } : {}),
                    'Accept': 'application/json, text/plain, */*'
                },
                signal
            });
            if (!res.ok)
                throw new Error(`TW_VERIFY_HTTP_${res.status}`);
            const j = await res.json();
            // ยึดตามรูปที่คุณให้มา
            const v = j?.data?.voucher;
            const owner = j?.data?.owner_profile?.full_name;
            const remaining = typeof v?.available === 'number' ? v.available : undefined;
            return { valid: j?.status?.code === 'SUCCESS' && v?.status === 'active', issuer: owner, remaining };
        }
        finally {
            done();
        }
    }
    async redeem({ phone, giftUrl }) {
        const link = parseLinkFromGiftUrl(giftUrl);
        const verifyUrl = `https://gift.truemoney.com/campaign/vouchers/${link}/verify?mobile=${encodeURIComponent(phone)}`;
        const redeemUrl = `https://gift.truemoney.com/campaign/vouchers/${link}/redeem`;
        // 1) verify + ผูกเบอร์ (ตามตัวอย่างที่คุณให้มา)
        await __classPrivateFieldGet(this, _VoucherTrueWallet_instances, "m", _VoucherTrueWallet_fetchJson).call(this, verifyUrl, { method: 'GET' });
        // 2) redeem
        // บางรอบไม่ต้องส่ง body แต่เพื่อความชัดเจนส่ง mobile ไปด้วย
        const j = await __classPrivateFieldGet(this, _VoucherTrueWallet_instances, "m", _VoucherTrueWallet_fetchJson).call(this, redeemUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ mobile: phone })
        });
        // แปลงผลลัพธ์ตามรูป JSON ที่คุณให้
        const v = j?.data?.voucher;
        const ticket = j?.data?.my_ticket;
        const owner = j?.data?.owner_profile?.full_name;
        const amountStr = v?.redeemed_amount_baht ?? v?.amount_baht;
        const amount = amountStr ? Number(amountStr) : 0;
        // ใช้เวลาล่าสุดเป็น reference คร่าว ๆ (ถ้าไม่มีฟิลด์เฉพาะ)
        const reference = String(v?.voucher_id ?? ticket?.update_date ?? '');
        return { amount, currency: 'THB', issuer: owner, reference };
    }
}
exports.VoucherTrueWallet = VoucherTrueWallet;
_VoucherTrueWallet_instances = new WeakSet(), _VoucherTrueWallet_fetchJson = 
// helper
async function _VoucherTrueWallet_fetchJson(url, init) {
    const { signal, done } = msTimeoutAbort(this.timeout);
    try {
        const res = await fetch(url, {
            ...init,
            headers: {
                'User-Agent': this.ua,
                //   ...(this.cookie ? { 'Cookie': this.cookie } : {}),
                ...(init.headers || {}),
                'Accept': 'application/json, text/plain, */*'
            },
            signal
        });
        if (!res.ok) {
            if (res.status === 429)
                throw Object.assign(new Error('UPSTREAM_RATE_LIMIT'), { code: 'UPSTREAM_RATE_LIMIT' });
            if (res.status === 401 || res.status === 403)
                throw Object.assign(new Error('UPSTREAM_AUTH'), { code: 'UPSTREAM_AUTH' });
            throw Object.assign(new Error(`UPSTREAM_${res.status}`), { code: 'UPSTREAM' });
        }
        const j = await res.json().catch(() => ({}));
        if (j?.status?.code !== 'SUCCESS') {
            throw Object.assign(new Error(j?.status?.message || 'VOUCHER_INVALID'), { code: 'VOUCHER_INVALID', meta: j });
        }
        return j;
    }
    catch (e) {
        if (e?.name === 'AbortError')
            throw Object.assign(new Error('UPSTREAM_TIMEOUT'), { code: 'UPSTREAM_TIMEOUT' });
        throw e;
    }
    finally {
        done();
    }
};
