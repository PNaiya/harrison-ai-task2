import { validateEmail, validatePassword } from './validation';

describe('validateEmail', () => {
  test('valid email', () => {
    expect(validateEmail('test@example.com')).toBe(true);
  });

  test('invalid email', () => {
    expect(validateEmail('bad-email')).toBe(false);
  });
});

describe('validatePassword', () => {
  test('valid password', () => {
    expect(validatePassword('Abcdef1!')).toBe(true);
  });

  test('invalid password (no uppercase)', () => {
    expect(validatePassword('abcdef1!')).toBe(false);
  });
});