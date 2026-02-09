import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { getTasks, saveTasks, getLastAlertDate, setLastAlertDate } from './storage';
import type { Task } from './types';
import { Plus, Calendar, CheckCircle2, Circle } from 'lucide-react';

export function TasksRemindersPanel() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTaskText, setNewTaskText] = useState('');
  const [newTaskDate, setNewTaskDate] = useState('');

  useEffect(() => {
    // Load tasks
    const loadedTasks = getTasks();
    setTasks(loadedTasks);

    // Check for reminders
    checkReminders(loadedTasks);
  }, []);

  const checkReminders = (taskList: Task[]) => {
    const today = new Date().toDateString();
    const lastAlert = getLastAlertDate();

    if (today !== lastAlert) {
      const now = new Date();
      now.setHours(0, 0, 0, 0);

      taskList.forEach(task => {
        if (task.date && !task.completed) {
          const taskDate = new Date(task.date);
          taskDate.setHours(0, 0, 0, 0);

          if (taskDate <= now) {
            alert(`Reminder: Pending task - ${task.text}`);
          }
        }
      });

      setLastAlertDate(today);
    }
  };

  const handleAddTask = () => {
    if (!newTaskText.trim()) return;

    const newTask: Task = {
      id: Date.now().toString(),
      text: newTaskText,
      date: newTaskDate || undefined,
      completed: false
    };

    const updatedTasks = [...tasks, newTask];
    setTasks(updatedTasks);
    saveTasks(updatedTasks);

    setNewTaskText('');
    setNewTaskDate('');
  };

  const handleToggleComplete = (taskId: string) => {
    const updatedTasks = tasks.map(task =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
    saveTasks(updatedTasks);
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const isOverdue = (dateString?: string, completed?: boolean) => {
    if (!dateString || completed) return false;
    const taskDate = new Date(dateString);
    const now = new Date();
    taskDate.setHours(0, 0, 0, 0);
    now.setHours(0, 0, 0, 0);
    return taskDate < now;
  };

  return (
    <div className="space-y-6">
      {/* Add Task Card */}
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle>Add New Task</CardTitle>
          <CardDescription>
            Create a task with an optional due date for reminders
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="task-text">Task Description *</Label>
            <Input
              id="task-text"
              value={newTaskText}
              onChange={(e) => setNewTaskText(e.target.value)}
              placeholder="Enter task description"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleAddTask();
                }
              }}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="task-date">Due Date (Optional)</Label>
            <Input
              id="task-date"
              type="date"
              value={newTaskDate}
              onChange={(e) => setNewTaskDate(e.target.value)}
            />
          </div>

          <Button onClick={handleAddTask} disabled={!newTaskText.trim()} className="w-full">
            <Plus className="mr-2 h-4 w-4" />
            Add Task
          </Button>
        </CardContent>
      </Card>

      {/* Tasks List Card */}
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle>Your Tasks</CardTitle>
          <CardDescription>
            {tasks.length === 0
              ? 'No tasks yet. Add your first task above.'
              : `${tasks.filter(t => !t.completed).length} pending, ${tasks.filter(t => t.completed).length} completed`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {tasks.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <Circle className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No tasks to display</p>
            </div>
          ) : (
            <div className="space-y-3">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className={`flex items-start gap-3 p-4 rounded-lg border transition-colors ${
                    task.completed
                      ? 'bg-muted/50 border-border'
                      : isOverdue(task.date, task.completed)
                      ? 'bg-destructive/5 border-destructive/30'
                      : 'bg-card border-border hover:bg-accent/50'
                  }`}
                >
                  <Checkbox
                    id={`task-${task.id}`}
                    checked={task.completed}
                    onCheckedChange={() => handleToggleComplete(task.id)}
                    className="mt-1"
                  />
                  <div className="flex-1 min-w-0">
                    <label
                      htmlFor={`task-${task.id}`}
                      className={`block text-sm font-medium cursor-pointer ${
                        task.completed ? 'line-through text-muted-foreground' : 'text-foreground'
                      }`}
                    >
                      {task.text}
                    </label>
                    {task.date && (
                      <div className="flex items-center gap-1.5 mt-1.5 text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        <span className={isOverdue(task.date, task.completed) ? 'text-destructive font-medium' : ''}>
                          {formatDate(task.date)}
                          {isOverdue(task.date, task.completed) && ' (Overdue)'}
                        </span>
                      </div>
                    )}
                  </div>
                  {task.completed && (
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
