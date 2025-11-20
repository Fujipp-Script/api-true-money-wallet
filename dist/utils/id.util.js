"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.genReadableId = genReadableId;
exports.splitApiKey = splitApiKey;
const crypto_1 = require("crypto");
function genReadableId(prefix) {
    const rnd = (0, crypto_1.randomBytes)(6).toString('hex'); // 12 chars
    return `${prefix}_${rnd}`;
}
function splitApiKey(full) {
    // รูป: ak_live_<publicPart>.<secretPart>
    const [lhs, secretPart] = full.split('.');
    return { keyId: lhs, secretPart };
}
