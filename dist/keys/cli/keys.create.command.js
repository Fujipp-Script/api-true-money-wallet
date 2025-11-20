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
exports.KeysCreateCommand = void 0;
// src/keys/cli/keys.create.command.ts
const nest_commander_1 = require("nest-commander");
const keys_service_1 = require("../keys.service");
let KeysCreateCommand = class KeysCreateCommand extends nest_commander_1.CommandRunner {
    constructor(svc) {
        super();
        this.svc = svc;
    }
    async run(passedParams, opts) {
        const o = opts ?? {}; // ✅ กัน undefined
        const clientId = o.client ?? passedParams[0];
        if (!clientId)
            throw new Error('--client <id> required');
        const ttlDays = o.ttl ? parseInt(String(o.ttl), 10) : undefined;
        const res = await this.svc.createKey(clientId, 'ak_live', ['redeem:create'], ttlDays);
        console.log('KEY CREATED');
        console.log('keyId:', res.keyId);
        console.log('fullKey (save now):', res.fullKey);
        console.log('expiresAt:', res.expiresAt ?? 'none');
    }
    parseClient(val) { return val; } // ✅ @Option ต้องอยู่บน "เมธอด" และ return ค่า
    parseTTL(val) { return val; } // ✅ เช่นเดียวกัน
};
exports.KeysCreateCommand = KeysCreateCommand;
__decorate([
    (0, nest_commander_1.Option)({ flags: '--client <clientId>' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", String)
], KeysCreateCommand.prototype, "parseClient", null);
__decorate([
    (0, nest_commander_1.Option)({ flags: '--ttl <days>' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", String)
], KeysCreateCommand.prototype, "parseTTL", null);
exports.KeysCreateCommand = KeysCreateCommand = __decorate([
    (0, nest_commander_1.Command)({ name: 'keys:create', description: 'Create API key' }),
    __metadata("design:paramtypes", [keys_service_1.KeysService])
], KeysCreateCommand);
