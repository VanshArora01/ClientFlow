import React from 'react';
import { fetchTasks } from '../../services/taskApi';
export const TaskCard = ({ task }: any) => <div>{task.title} - {task.status}</div>;
