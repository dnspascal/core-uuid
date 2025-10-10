import { describe, it, expect } from 'vitest';
import { getSecureRandomBytes } from '../src/index.js';

describe('getSecureRandomBytes', () => {
  it('should return a Uint8Array', async () => {
    const bytes = await getSecureRandomBytes(16);
    expect(bytes).toBeInstanceOf(Uint8Array);
  });

  it('should return correct length', async () => {
    const length = 32;
    const bytes = await getSecureRandomBytes(length);
    expect(bytes.length).toBe(length);
  });

  it('should return different values each time', async () => {
    const bytes1 = await getSecureRandomBytes(16);
    const bytes2 = await getSecureRandomBytes(16);
    // Chances of collision extremely low
    expect(bytes1).not.toEqual(bytes2);
  });

  it('should default to 16 bytes if no length is provided', async () => {
    const bytes = await getSecureRandomBytes();
    expect(bytes.length).toBe(16);
  });
});
