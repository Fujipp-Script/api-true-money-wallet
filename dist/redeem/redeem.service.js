"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RedeemService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../db/prisma.service");
const crypto_util_1 = require("../common/crypto.util");
const voucher_truewallet_1 = require("./adapter/voucher.truewallet");
let RedeemService = class RedeemService {
    constructor(prisma) {
        this.prisma = prisma;
        //   private adapter = new VoucherMock(); // ภายหลังสลับเป็น lib จริงได้
        this.adapter = new voucher_truewallet_1.VoucherTrueWallet();
    }
    async redeem(clientId, apiKeyId, body) {
        if (!body.phone || !body.gift_url)
            throw new common_1.BadRequestException('phone and gift_url required');
        const giftUrlHash = (0, crypto_util_1.sha256Hex)(body.gift_url);
        // idempotency guard
        if (body.idempotencyKey) {
            const exist = await this.prisma.redeemJob.findUnique({ where: { clientId_idempotencyKey: { clientId, idempotencyKey: body.idempotencyKey } } });
            if (exist)
                return exist;
        }
        const job = await this.prisma.redeemJob.create({
            data: { clientId, apiKeyId, phone: body.phone, giftUrlHash, status: 'CREATED', idempotencyKey: body.idempotencyKey },
        });
        try {
            await this.prisma.redeemJob.update({ where: { id: job.id }, data: { status: 'VERIFYING' } });
            const ck = await this.adapter.checkVoucher(body.gift_url);
            if (!ck.valid) {
                return await this.prisma.redeemJob.update({ where: { id: job.id }, data: { status: 'VERIFY_FAILED', failCode: 'VOUCHER_INVALID', failReason: 'not valid' } });
            }
            await this.prisma.redeemJob.update({ where: { id: job.id }, data: { status: 'REDEEMING' } });
            const res = await this.adapter.redeem({ phone: body.phone, giftUrl: body.gift_url });
            return await this.prisma.redeemJob.update({
                where: { id: job.id },
                data: { status: 'SUCCEEDED', amount: res.amount, currency: res.currency, issuer: res.issuer },
            });
        }
        catch (e) {
            const code = e?.code || 'UPSTREAM';
            const reason = String(e?.message ?? e);
            const data = { status: code === 'VOUCHER_INVALID' ? 'VERIFY_FAILED' : 'REDEEM_FAILED',
                failCode: code, failReason: reason };
            return await this.prisma.redeemJob.update({ where: { id: job.id }, data });
        }
    }
};
exports.RedeemService = RedeemService;
exports.RedeemService = RedeemService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], RedeemService);
