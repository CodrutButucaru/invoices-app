import * as bcrypt from 'bcryptjs';

describe('Auth hashing', () => {
  it('hashes and verifies a password', async () => {
    const hash = bcrypt.hashSync('password123', 10);
    expect(bcrypt.compareSync('password123', hash)).toBe(true);
  });
});
