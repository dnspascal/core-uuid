import { describe, it, expect } from 'vitest';
import { getSecureRandomBytes } from '../src/index.js';

describe('getSecureRandomBytes', () => {
  it('should return a Uint8Array', () => {
    const bytes = getSecureRandomBytes(16);
    expect(bytes).toBeInstanceOf(Uint8Array);
  });

  it('should return correct length', () => {
    const length = 32;
    const bytes = getSecureRandomBytes(length);
    expect(bytes.length).toBe(length);
  });

  it('should return different values each time', () => {
    const bytes1 = getSecureRandomBytes(16);
    const bytes2 = getSecureRandomBytes(16);
    // Chances of collision extremely low
    expect(bytes1).not.toEqual(bytes2);
  });

  it('should default to 16 bytes if no length is provided', () => {
    const bytes = getSecureRandomBytes();
    expect(bytes.length).toBe(16);
  });
});
