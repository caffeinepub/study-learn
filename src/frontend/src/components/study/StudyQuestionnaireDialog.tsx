import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Subject, GRADE_LEVELS } from '@/lib/subjects';
import { StudyPreferences, StudySessionResult } from './types';
import StudySummaryPanel from './StudySummaryPanel';
import StudySessionPanel from './StudySessionPanel';
import StudyResultsPanel from './StudyResultsPanel';
import { generateQuestions } from './questionGenerator';
import { savePastSession } from './pastSessions';
import { AlertCircle } from 'lucide-react';

interface StudyQuestionnaireDialogProps {
  subject: Subject;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

type DialogStep = 'questionnaire' | 'summary' | 'session' | 'results';

export default function StudyQuestionnaireDialog({
  subject,
  open,
  onOpenChange
}: StudyQuestionnaireDialogProps) {
  const [grade, setGrade] = useState<string>('');
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [currentStep, setCurrentStep] = useState<DialogStep>('questionnaire');
  const [sessionResult, setSessionResult] = useState<StudySessionResult | null>(null);
  const [error, setError] = useState<string>('');

  const handleTopicToggle = (topic: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
    setError('');
  };

  const handleBegin = () => {
    if (!grade) {
      setError('Please select a grade level');
      return;
    }
    if (selectedTopics.length === 0) {
      setError('Please select at least one topic');
      return;
    }
    setError('');
    setCurrentStep('summary');
  };

  const handleStartLearning = () => {
    setCurrentStep('session');
  };

  const handleEdit = () => {
    setCurrentStep('questionnaire');
  };

  const handleSessionFinish = (result: StudySessionResult) => {
    setSessionResult(result);
    
    // Save to past sessions history
    savePastSession({
      completionDate: new Date().toISOString(),
      subject: result.subject,
      accuracyPercent: result.accuracyPercent
    });
    
    setCurrentStep('results');
  };

  const handleStudyAgain = () => {
    setSessionResult(null);
    setCurrentStep('session');
  };

  const handleEditFromResults = () => {
    setSessionResult(null);
    setCurrentStep('questionnaire');
  };

  const handleReset = () => {
    setGrade('');
    setSelectedTopics([]);
    setCurrentStep('questionnaire');
    setSessionResult(null);
    setError('');
  };

  const handleClose = (open: boolean) => {
    if (!open) {
      handleReset();
    }
    onOpenChange(open);
  };

  const preferences: StudyPreferences = {
    subject: subject.label,
    grade,
    topics: selectedTopics
  };

  const questions = currentStep === 'session' ? generateQuestions(subject.label, selectedTopics) : [];

  const getDialogTitle = () => {
    switch (currentStep) {
      case 'questionnaire':
        return `Customize Your ${subject.label} Study Session`;
      case 'summary':
        return 'Study Session Summary';
      case 'session':
        return `${subject.label} Study Session`;
      case 'results':
        return 'Session Complete!';
    }
  };

  const getDialogDescription = () => {
    switch (currentStep) {
      case 'questionnaire':
        return 'Select your grade level and topics to create a personalized study experience';
      case 'summary':
        return 'Review your selections and start studying';
      case 'session':
        return 'Answer each question to the best of your ability';
      case 'results':
        return 'Here are your results and mastery levels';
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl">
            <span>{subject.icon}</span>
            {getDialogTitle()}
          </DialogTitle>
          <DialogDescription>{getDialogDescription()}</DialogDescription>
        </DialogHeader>

        {currentStep === 'questionnaire' && (
          <ScrollArea className="flex-1 pr-4">
            <div className="space-y-6 py-4">
              {/* Grade Selection */}
              <div className="space-y-3">
                <Label htmlFor="grade-select" className="text-base font-semibold">
                  Grade Level <span className="text-destructive">*</span>
                </Label>
                <Select value={grade} onValueChange={setGrade}>
                  <SelectTrigger id="grade-select" className="w-full">
                    <SelectValue placeholder="Select your grade level" />
                  </SelectTrigger>
                  <SelectContent>
                    {GRADE_LEVELS.map((level) => (
                      <SelectItem key={level.value} value={level.value}>
                        {level.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Topic Selection */}
              <div className="space-y-3">
                <Label className="text-base font-semibold">
                  Topics <span className="text-destructive">*</span>
                </Label>
                <p className="text-sm text-muted-foreground">
                  Select one or more topics you'd like to study
                </p>
                <div className="space-y-3 pt-2">
                  {subject.topics.map((topic) => (
                    <div key={topic} className="flex items-center space-x-3">
                      <Checkbox
                        id={`topic-${topic}`}
                        checked={selectedTopics.includes(topic)}
                        onCheckedChange={() => handleTopicToggle(topic)}
                      />
                      <Label
                        htmlFor={`topic-${topic}`}
                        className="text-sm font-normal cursor-pointer flex-1"
                      >
                        {topic}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="flex items-center gap-2 p-3 bg-destructive/10 text-destructive rounded-md border border-destructive/20">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <p className="text-sm font-medium">{error}</p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <Button
                  variant="outline"
                  onClick={() => handleClose(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button onClick={handleBegin} className="flex-1">
                  Begin Studying
                </Button>
              </div>
            </div>
          </ScrollArea>
        )}

        {currentStep === 'summary' && (
          <ScrollArea className="flex-1 pr-4">
            <StudySummaryPanel preferences={preferences} onEdit={handleEdit} onStart={handleStartLearning} />
          </ScrollArea>
        )}

        {currentStep === 'session' && (
          <ScrollArea className="flex-1 pr-4">
            <StudySessionPanel
              subject={preferences.subject}
              grade={preferences.grade}
              topics={preferences.topics}
              questions={questions}
              onFinish={handleSessionFinish}
            />
          </ScrollArea>
        )}

        {currentStep === 'results' && sessionResult && (
          <ScrollArea className="flex-1 pr-4">
            <StudyResultsPanel
              result={sessionResult}
              onStudyAgain={handleStudyAgain}
              onEditSelections={handleEditFromResults}
            />
          </ScrollArea>
        )}
      </DialogContent>
    </Dialog>
  );
}
