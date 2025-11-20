"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.aesGcmEncrypt = aesGcmEncrypt;
exports.aesGcmDecrypt = aesGcmDecrypt;
exports.sha256Hex = sha256Hex;
const crypto_1 = require("crypto");
function aesGcmEncrypt(masterKey, plaintext) {
    const iv = (0, crypto_1.randomBytes)(12);
    const cipher = (0, crypto_1.createCipheriv)('aes-256-gcm', masterKey, iv);
    const enc = Buffer.concat([cipher.update(plaintext), cipher.final()]);
    const tag = cipher.getAuthTag();
    return Buffer.concat([iv, enc, tag]); // เก็บรวมกัน
}
function aesGcmDecrypt(masterKey, payload) {
    const iv = payload.subarray(0, 12);
    const tag = payload.subarray(payload.length - 16);
    const enc = payload.subarray(12, payload.length - 16);
    const decipher = (0, crypto_1.createDecipheriv)('aes-256-gcm', masterKey, iv);
    decipher.setAuthTag(tag);
    const dec = Buffer.concat([decipher.update(enc), decipher.final()]);
    return dec;
}
function sha256Hex(input) {
    return (0, crypto_1.createHash)('sha256').update(input).digest('hex');
}
