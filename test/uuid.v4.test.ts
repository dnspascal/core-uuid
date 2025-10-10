import { describe, it, expect } from 'vitest';
import { uuidv4 } from '../src/index.js';

describe('UUID v4', () => {
  it('should generate a string', async () => {
    const id = await uuidv4();
    expect(typeof id).toBe('string');
  });

  it('should have correct length (36 chars)', async () => {
    const id = await uuidv4();
    expect(id.length).toBe(36);
  });

  it('should match UUID v4 format', async () => {
    const id = await uuidv4();
    const uuidv4Regex =
      /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    expect(uuidv4Regex.test(id)).toBe(true);
  });

  it('should generate unique IDs', async () => {
    const ids = await Promise.all([uuidv4(), uuidv4(), uuidv4()]);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(ids.length);
  });
});
