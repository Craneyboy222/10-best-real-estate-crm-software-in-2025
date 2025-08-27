import { authenticateUser, authorizeUser } from '../services/authService';
import { testUserData } from '../test-utils/tests';

describe('Authentication Service', () => {
  test('should authenticate valid user credentials', () => {
    const result = authenticateUser(testUserData.validUser);
    expect(result).toBe(true);
  });

  test('should not authenticate invalid user credentials', () => {
    const result = authenticateUser(testUserData.invalidUser);
    expect(result).toBe(false);
  });

  test('should authorize user with valid token', () => {
    const result = authorizeUser(testUserData.validToken);
    expect(result).toBe(true);
  });

  test('should not authorize user with invalid token', () => {
    const result = authorizeUser(testUserData.invalidToken);
    expect(result).toBe(false);
  });
});