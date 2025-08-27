import { getUserById, createUser } from '../services/userService';
import { testUserData } from '../test-utils/tests';

describe('User Service', () => {
  test('should retrieve user by ID', async () => {
    const user = await getUserById(1);
    expect(user).toEqual(testUserData.validUser);
  });

  test('should create a new user', async () => {
    const newUser = await createUser(testUserData.newUser);
    expect(newUser).toHaveProperty('id');
  });
});