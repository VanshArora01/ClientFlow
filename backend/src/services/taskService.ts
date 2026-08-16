import { Task } from '../models/Task';
import { Milestone } from '../models/Milestone';
import { User } from '../models/User';
export const getTasks = (): Task[] => [{ id: '1', milestoneId: '1', title: 'Setup DB', status: 'TODO' }];
