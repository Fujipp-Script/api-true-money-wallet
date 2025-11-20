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
exports.ApiKeyGuard = void 0;
// src/common/auth.guard.ts
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../db/prisma.service");
let ApiKeyGuard = class ApiKeyGuard {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async canActivate(context) {
        const req = context.switchToHttp().getRequest();
        const keyId = req.header('x-api-key') || req.header('X-Api-Key');
        if (!keyId) {
            throw new common_1.UnauthorizedException('missing x-api-key');
        }
        const key = await this.prisma.apiKey.findUnique({ where: { id: keyId } });
        if (!key) {
            throw new common_1.ForbiddenException('invalid key');
        }
        if (key.status !== 'ACTIVE') {
            throw new common_1.ForbiddenException('key not active');
        }
        if (key.expiresAt && key.expiresAt < new Date()) {
            throw new common_1.ForbiddenException('key expired');
        }
        // แนบข้อมูลคีย์ให้ handler ใช้ต่อ
        req.apiKey = key;
        // อัปเดต lastUsedAt แบบ async ไม่บล็อกคำขอ
        this.prisma.apiKey
            .update({ where: { id: keyId }, data: { lastUsedAt: new Date() } })
            .catch(() => { });
        return true;
    }
};
exports.ApiKeyGuard = ApiKeyGuard;
exports.ApiKeyGuard = ApiKeyGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ApiKeyGuard);
