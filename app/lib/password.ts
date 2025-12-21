import 'server-only';
import bcrypt from 'bcryptjs';

export async function comparePasswords(
    password: string,
    hashedPassword: string
) {
    return bcrypt.compare(password, hashedPassword);
}
