import { getClients } from '../services/clientService';
export const fetchClients = (req: any, res: any) => res.json(getClients());
