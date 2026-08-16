import { login } from '../services/authService';
export const handleLogin = (req: any, res: any) => res.json(login(req.body.email));
