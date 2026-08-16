import { User } from '../models/User';
import { generateToken } from '../utils/jwtUtils';
export const login = (email: string) => ({ token: generateToken('123'), user: { email, role: 'Admin' } as User });
