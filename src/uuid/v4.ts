import { getSecureRandomBytes } from "../random/secure-random.js";

/**
 * Generate a UUID v4 (RFC 4122 compliant)
 * Uses cryptographically secure random bytes.
 */

export async function uuidv4(): Promise<string> {
    const bytes = await getSecureRandomBytes(16);

    // Set version (4) and variant bits
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;

    // Convert bytes → hex → UUID string
    const hex = Array.from(bytes, (b: number) => b.toString(16).padStart(2, "0"));

    return [
        hex.slice(0, 4).join(""),
        hex.slice(4, 6).join(""),
        hex.slice(6, 8).join(""),
        hex.slice(8, 10).join(""),
        hex.slice(10, 16).join("")
    ].join("-");
}

export default uuidv4;
