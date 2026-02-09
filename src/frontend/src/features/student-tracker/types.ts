export interface Student {
  code: string;
  year: number;
  name: string;
  country: string;
  program: string;
  coordinator: string;
}

export interface Task {
  id: string;
  text: string;
  date?: string;
  completed: boolean;
}
