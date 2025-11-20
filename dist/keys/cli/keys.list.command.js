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
exports.KeysListCommand = void 0;
const nest_commander_1 = require("nest-commander");
const keys_service_1 = require("../keys.service");
let KeysListCommand = class KeysListCommand extends nest_commander_1.CommandRunner {
    constructor(svc) {
        super();
        this.svc = svc;
    }
    async run(_, opts) {
        const rows = await this.svc.listKeys(opts.client);
        console.table(rows);
    }
    parseClient(val) { return val; }
};
exports.KeysListCommand = KeysListCommand;
__decorate([
    (0, nest_commander_1.Option)({ flags: '--client <clientId>' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], KeysListCommand.prototype, "parseClient", null);
exports.KeysListCommand = KeysListCommand = __decorate([
    (0, nest_commander_1.Command)({ name: 'keys:list', description: 'List API keys' }),
    __metadata("design:paramtypes", [keys_service_1.KeysService])
], KeysListCommand);
