import { getProjects } from '../services/projectService';
export const fetchProjects = (req: any, res: any) => res.json(getProjects());
