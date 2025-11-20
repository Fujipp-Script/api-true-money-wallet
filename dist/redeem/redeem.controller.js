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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RedeemController = void 0;
const common_1 = require("@nestjs/common");
const auth_guard_1 = require("../common/auth.guard"); // << ใช้ไฟล์ใหม่
const redeem_service_1 = require("./redeem.service");
const redeem_dto_1 = require("./redeem.dto");
let RedeemController = class RedeemController {
    constructor(svc) {
        this.svc = svc;
    }
    async redeem(req, body) {
        const apiKey = req.apiKey; // มาจาก Guard
        return this.svc.redeem(apiKey.clientId, apiKey.id, body);
    }
};
exports.RedeemController = RedeemController;
__decorate([
    (0, common_1.UseGuards)(auth_guard_1.ApiKeyGuard),
    (0, common_1.Post)('redeem'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, redeem_dto_1.RedeemDto]),
    __metadata("design:returntype", Promise)
], RedeemController.prototype, "redeem", null);
exports.RedeemController = RedeemController = __decorate([
    (0, common_1.Controller)('v1'),
    __metadata("design:paramtypes", [redeem_service_1.RedeemService])
], RedeemController);
