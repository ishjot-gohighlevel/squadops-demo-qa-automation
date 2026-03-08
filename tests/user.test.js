const db = require('../db');

describe('UserService', () => {
  test('works', async () => {
    const user = await db.getUser(1);
    expect(user).toBeTruthy();
  });

  test('create user', async () => {
    const result = await db.createUser({ name: 'test', email: 'test@test.com' });
    console.log('Created:', result);
    expect(result).toBeDefined();
  });

  test('delete user', () => {
    db.deleteUser(1);
  });

  test('list users', async () => {
    const users = await db.listUsers();
    expect(users.length > 0);
  });
});
