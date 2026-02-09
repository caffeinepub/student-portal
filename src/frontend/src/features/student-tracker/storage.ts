import type { Student, Task } from './types';

const TASKS_KEY = 'student_tracker_tasks';
const LAST_ALERT_KEY = 'lastAlert';

// Student record helpers
export function saveStudent(student: Student): void {
  try {
    localStorage.setItem(student.code, JSON.stringify(student));
  } catch (error) {
    console.error('Failed to save student:', error);
    throw new Error('Failed to save student details');
  }
}

export function getStudent(code: string): Student | null {
  try {
    const data = localStorage.getItem(code);
    if (!data) return null;
    return JSON.parse(data) as Student;
  } catch (error) {
    console.error('Failed to get student:', error);
    return null;
  }
}

// Task helpers
export function saveTasks(tasks: Task[]): void {
  try {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error('Failed to save tasks:', error);
    throw new Error('Failed to save tasks');
  }
}

export function getTasks(): Task[] {
  try {
    const data = localStorage.getItem(TASKS_KEY);
    if (!data) return [];
    return JSON.parse(data) as Task[];
  } catch (error) {
    console.error('Failed to get tasks:', error);
    return [];
  }
}

// Reminder tracking helpers
export function getLastAlertDate(): string | null {
  return localStorage.getItem(LAST_ALERT_KEY);
}

export function setLastAlertDate(date: string): void {
  localStorage.setItem(LAST_ALERT_KEY, date);
}

// Backup helper
export function getAllLocalStorageData(): Record<string, string> {
  const data: Record<string, string> = {};
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key) {
      const value = localStorage.getItem(key);
      if (value !== null) {
        data[key] = value;
      }
    }
  }
  return data;
}
