"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RedeemModule = void 0;
const common_1 = require("@nestjs/common");
const redeem_controller_1 = require("./redeem.controller");
const redeem_service_1 = require("./redeem.service");
const prisma_module_1 = require("../db/prisma.module");
const auth_guard_1 = require("../common/auth.guard");
let RedeemModule = class RedeemModule {
};
exports.RedeemModule = RedeemModule;
exports.RedeemModule = RedeemModule = __decorate([
    (0, common_1.Module)({
        imports: [prisma_module_1.PrismaModule],
        controllers: [redeem_controller_1.RedeemController],
        providers: [redeem_service_1.RedeemService, auth_guard_1.ApiKeyGuard],
    })
], RedeemModule);
