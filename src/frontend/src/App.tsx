import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { StudentDetailsPanel } from '@/features/student-tracker/StudentDetailsPanel';
import { TasksRemindersPanel } from '@/features/student-tracker/TasksRemindersPanel';
import { BackupExportPanel } from '@/features/student-tracker/BackupExportPanel';
import { LoginScreen } from '@/features/auth/LoginScreen';
import { useLocalAuth } from '@/auth/useLocalAuth';
import { GraduationCap, Heart, LogOut } from 'lucide-react';

function App() {
  const { isAuthenticated, isInitializing, login, logout } = useLocalAuth();

  // Show nothing while checking auth state
  if (isInitializing) {
    return null;
  }

  // Show login screen if not authenticated
  if (!isAuthenticated) {
    return <LoginScreen onLogin={login} />;
  }

  // Show portal if authenticated
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-soft">
                <GraduationCap className="h-7 w-7" />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-foreground">
                  Student Portal
                </h1>
                <p className="text-sm text-muted-foreground">
                  Manage your academic journey
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={logout}
              className="gap-2"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="details" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="details">Student Details</TabsTrigger>
            <TabsTrigger value="tasks">Tasks & Reminders</TabsTrigger>
            <TabsTrigger value="backup">Backup & Export</TabsTrigger>
          </TabsList>

          <TabsContent value="details" className="mt-0">
            <StudentDetailsPanel />
          </TabsContent>

          <TabsContent value="tasks" className="mt-0">
            <TasksRemindersPanel />
          </TabsContent>

          <TabsContent value="backup" className="mt-0">
            <BackupExportPanel />
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card mt-16">
        <div className="container mx-auto px-4 py-6">
          <p className="text-center text-sm text-muted-foreground">
            © 2026. Built with <Heart className="inline h-4 w-4 text-destructive fill-destructive" /> using{' '}
            <a
              href="https://caffeine.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground hover:text-primary transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
