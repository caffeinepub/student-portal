import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { saveStudent } from './storage';
import { AlertCircle, Save } from 'lucide-react';

export function StudentDetailsPanel() {
  const [formData, setFormData] = useState({
    code: '',
    year: new Date().getFullYear(),
    name: '',
    country: '',
    program: '',
    coordinator: ''
  });
  const [error, setError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const handleChange = (field: string, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (error && field === 'code') {
      setError('');
    }
  };

  const handleSave = () => {
    // Validate student code
    if (!formData.code.trim()) {
      setError('Student Code is required');
      return;
    }

    setIsSaving(true);
    try {
      saveStudent(formData);
      alert(`Student details saved for year ${formData.year}`);
      setError('');
    } catch (err) {
      setError('Failed to save student details. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Card className="shadow-soft">
      <CardHeader>
        <CardTitle>Student Details</CardTitle>
        <CardDescription>
          Enter and save student information for tracking
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="code">Student Code *</Label>
            <Input
              id="code"
              value={formData.code}
              onChange={(e) => handleChange('code', e.target.value)}
              placeholder="e.g., STU2026001"
              className={error ? 'border-destructive' : ''}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="year">Application Year</Label>
            <Input
              id="year"
              type="number"
              value={formData.year}
              onChange={(e) => handleChange('year', parseInt(e.target.value) || new Date().getFullYear())}
              placeholder="2026"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder="Full name"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="country">Country</Label>
            <Input
              id="country"
              value={formData.country}
              onChange={(e) => handleChange('country', e.target.value)}
              placeholder="Country of origin"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="program">Program</Label>
            <Input
              id="program"
              value={formData.program}
              onChange={(e) => handleChange('program', e.target.value)}
              placeholder="e.g., Computer Science"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="coordinator">Coordinator</Label>
            <Input
              id="coordinator"
              value={formData.coordinator}
              onChange={(e) => handleChange('coordinator', e.target.value)}
              placeholder="Academic coordinator name"
            />
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <Button
            onClick={handleSave}
            disabled={isSaving}
            className="min-w-32"
          >
            <Save className="mr-2 h-4 w-4" />
            {isSaving ? 'Saving...' : 'Save Student'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
