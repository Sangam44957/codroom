import { TextDecoder, TextEncoder } from "node:util";

globalThis.TextEncoder = TextEncoder;
globalThis.TextDecoder = TextDecoder;

process.env.JWT_SECRET = "test-secret-that-is-long-enough-for-hs256";
process.env.INTERNAL_SECRET = "test-internal-secret";
process.env.NODE_ENV = "test";
