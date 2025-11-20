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
exports.KeysDeleteCommand = void 0;
const nest_commander_1 = require("nest-commander");
const keys_service_1 = require("../keys.service");
let KeysDeleteCommand = class KeysDeleteCommand extends nest_commander_1.CommandRunner {
    constructor(svc) {
        super();
        this.svc = svc;
    }
    async run([keyId]) {
        await this.svc.hardDelete(keyId);
        console.log('deleted:', keyId);
    }
};
exports.KeysDeleteCommand = KeysDeleteCommand;
exports.KeysDeleteCommand = KeysDeleteCommand = __decorate([
    (0, nest_commander_1.Command)({ name: 'keys:delete', arguments: '<keyId>' }),
    __metadata("design:paramtypes", [keys_service_1.KeysService])
], KeysDeleteCommand);
