/**
 * Default main consts
 */

export const UUID_BYTES = 16;
export const TOKEN_BYTES = 32;


/**
 * Generates cryptographically secure random bytes
 * @param length - Number of bytes to generate (default: 16)
 * @returns Uint8Array of random bytes
 */


export function getSecureRandomBytes(length = 16): Uint8Array {
    if (!globalThis.crypto?.getRandomValues) {
        throw new Error(
            "crypto.getRandomValues is not available. " +
            "Requires Node.js 15+, Deno, Bun, or a modern browser."
        );
    }

    const bytes = new Uint8Array(length);
    globalThis.crypto.getRandomValues(bytes);
    return bytes;
}