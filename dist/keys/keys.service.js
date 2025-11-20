"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.KeysService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../db/prisma.service");
const crypto_1 = require("crypto");
const argon2 = __importStar(require("argon2"));
const crypto_util_1 = require("../common/crypto.util");
const id_util_1 = require("../utils/id.util");
// ...imports คงเดิม
let KeysService = class KeysService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async createKey(clientId, prefix = 'ak_live', scopes = ['redeem:create'], ttlDays) {
        const keyId = (0, id_util_1.genReadableId)(prefix);
        const secretPlain = (0, crypto_1.randomBytes)(32);
        const secretHash = await argon2.hash(secretPlain.toString('base64url'), { type: argon2.argon2id });
        const master = Buffer.from(process.env.MASTER_KEY, /==|=|-/i.test(process.env.MASTER_KEY) ? 'base64' : 'hex');
        const secretEncrypted = (0, crypto_util_1.aesGcmEncrypt)(master, secretPlain);
        const expiresAt = ttlDays ? new Date(Date.now() + ttlDays * 86400_000) : null;
        const rec = await this.prisma.apiKey.create({
            data: {
                id: keyId,
                clientId,
                prefix,
                secretHash,
                secretEncrypted,
                scopes: JSON.stringify(scopes), // ✅ เก็บเป็นสตริง
                expiresAt,
            },
        });
        const fullKey = `${keyId}.${secretPlain.toString('base64url')}`;
        return { keyId: rec.id, fullKey, expiresAt };
    }
    async listKeys(clientId) {
        const rows = await this.prisma.apiKey.findMany({
            where: { clientId: clientId ?? undefined },
            select: {
                id: true, clientId: true, status: true, expiresAt: true,
                lastUsedAt: true, rateLimitPerMin: true, scopes: true, createdAt: true
            },
            orderBy: { createdAt: 'desc' },
        });
        // (optional) parse scopes เพื่อโชว์สวย ๆ
        return rows.map(r => ({
            ...r,
            scopes: (() => { try {
                return JSON.parse(r.scopes);
            }
            catch {
                return r.scopes;
            } })(),
        }));
    }
    async revoke(keyId) {
        return this.prisma.apiKey.update({ where: { id: keyId }, data: { status: 'REVOKED' } }); // ✅ status เป็น string
    }
    async hardDelete(keyId) {
        return this.prisma.apiKey.delete({ where: { id: keyId } });
    }
    async rotate(keyId, ttlDays) {
        const old = await this.prisma.apiKey.findUnique({ where: { id: keyId } });
        if (!old)
            throw new Error('not found');
        await this.revoke(keyId);
        // old.scopes เป็น string → แปลงกลับเป็น array
        let scopes = ['redeem:create'];
        try {
            scopes = JSON.parse(old.scopes ?? '["redeem:create"]');
        }
        catch { }
        return this.createKey(old.clientId, old.prefix, scopes, ttlDays);
    }
};
exports.KeysService = KeysService;
exports.KeysService = KeysService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], KeysService);
