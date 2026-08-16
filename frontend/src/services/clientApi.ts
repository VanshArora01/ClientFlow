export const fetchClients = async () => fetch('/api/clients').then(res => res.json());
