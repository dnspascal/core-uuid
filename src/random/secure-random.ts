export const UUID_BYTES = 16;
export const TOKEN_BYTES = 32;


/**
 * 
 * 
 * @param length 
 * @returns 
 * 
 * Generates random secured bytes given length
 */

export async function getSecureRandomBytes(length = 16): Promise<Uint8Array> {
    const bytes = new Uint8Array(length);

    if (typeof globalThis.crypto !== "undefined") {
        globalThis.crypto.getRandomValues(bytes);
    } else {

        const { webcrypto } = await import("node:crypto");
        webcrypto.getRandomValues(bytes);
    }

    return bytes;
}