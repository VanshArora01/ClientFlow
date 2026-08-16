import { getTasks } from '../services/taskService';
export const fetchTasks = (req: any, res: any) => res.json(getTasks());
