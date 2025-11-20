"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.hmacHexSHA256 = hmacHexSHA256;
exports.signMessage = signMessage;
const crypto_1 = require("crypto");
function hmacHexSHA256(secret, msg) {
    return (0, crypto_1.createHmac)('sha256', secret).update(msg).digest('hex');
}
/** สร้าง message สำหรับเซ็น: METHOD\nPATH\nTIMESTAMP\nBODY */
function signMessage(method, path, timestamp, body) {
    const bodyStr = body ? JSON.stringify(body) : '';
    return [method.toUpperCase(), path, timestamp, bodyStr].join('\n');
}
