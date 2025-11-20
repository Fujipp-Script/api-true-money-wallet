#!/usr/bin/env ts-node
"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const nest_commander_1 = require("nest-commander");
const common_1 = require("@nestjs/common");
const prisma_module_1 = require("../../db/prisma.module");
const keys_service_1 = require("../keys.service");
const keys_create_command_1 = require("./keys.create.command");
const keys_list_command_1 = require("./keys.list.command");
const keys_revoke_command_1 = require("./keys.revoke.command");
const keys_delete_command_1 = require("./keys.delete.command");
const keys_rotate_command_1 = require("./keys.rotate.command");
let KeysCliModule = class KeysCliModule {
};
KeysCliModule = __decorate([
    (0, common_1.Module)({
        imports: [prisma_module_1.PrismaModule],
        providers: [keys_service_1.KeysService, keys_create_command_1.KeysCreateCommand, keys_list_command_1.KeysListCommand, keys_revoke_command_1.KeysRevokeCommand, keys_delete_command_1.KeysDeleteCommand, keys_rotate_command_1.KeysRotateCommand],
    })
], KeysCliModule);
async function bootstrap() {
    await nest_commander_1.CommandFactory.run(KeysCliModule, ['warn', 'error']);
}
bootstrap();
