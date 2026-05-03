import { describe, expect, it } from 'vitest';
import { greet } from './greeting';

describe('greet', () => {
  it('returns a prefixed greeting', () => {
    expect(greet('World')).toBe('Hello World');
  });
});
