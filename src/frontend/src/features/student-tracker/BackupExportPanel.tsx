import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { getAllLocalStorageData } from './storage';
import { Download, Database } from 'lucide-react';

export function BackupExportPanel() {
  const handleBackup = () => {
    try {
      const data = getAllLocalStorageData();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = 'student_tracker_backup.json';
      link.click();
      URL.revokeObjectURL(link.href);
    } catch (error) {
      console.error('Backup failed:', error);
      alert('Failed to create backup. Please try again.');
    }
  };

  return (
    <Card className="shadow-soft">
      <CardHeader>
        <CardTitle>Backup & Export</CardTitle>
        <CardDescription>
          Download all your student portal data as a JSON file
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-start gap-4 p-6 rounded-lg bg-muted/50 border border-border">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary flex-shrink-0">
            <Database className="h-6 w-6" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-foreground mb-1">
              Export Your Data
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Create a backup of all your student details, tasks, and settings. 
              The backup file will be saved as <code className="px-1.5 py-0.5 rounded bg-background text-xs font-mono">student_tracker_backup.json</code>.
            </p>
            <Button onClick={handleBackup} size="lg">
              <Download className="mr-2 h-4 w-4" />
              Backup Data
            </Button>
          </div>
        </div>

        <div className="space-y-3 text-sm text-muted-foreground">
          <p className="font-medium text-foreground">What's included in the backup:</p>
          <ul className="space-y-2 ml-4">
            <li className="flex items-start gap-2">
              <span className="text-primary mt-0.5">•</span>
              <span>All student records saved by Student Code</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-0.5">•</span>
              <span>Complete task list with due dates and completion status</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-0.5">•</span>
              <span>Reminder tracking information</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-0.5">•</span>
              <span>All other application settings and data</span>
            </li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
