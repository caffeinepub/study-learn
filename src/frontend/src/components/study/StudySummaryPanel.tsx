import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { StudyPreferences } from './types';
import { CheckCircle2, Edit } from 'lucide-react';

interface StudySummaryPanelProps {
  preferences: StudyPreferences;
  onEdit: () => void;
  onStart: () => void;
}

export default function StudySummaryPanel({ preferences, onEdit, onStart }: StudySummaryPanelProps) {
  const gradeLabel =
    preferences.grade === 'college'
      ? 'College'
      : `${preferences.grade}${preferences.grade.endsWith('1') ? 'st' : preferences.grade.endsWith('2') ? 'nd' : preferences.grade.endsWith('3') ? 'rd' : 'th'} Grade`;

  return (
    <div className="space-y-6 py-4">
      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="pt-6 space-y-4">
          {/* Subject */}
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
              Subject
            </h3>
            <p className="text-lg font-semibold">{preferences.subject}</p>
          </div>

          <Separator />

          {/* Grade */}
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
              Grade Level
            </h3>
            <p className="text-lg font-semibold">{gradeLabel}</p>
          </div>

          <Separator />

          {/* Topics */}
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
              Selected Topics ({preferences.topics.length})
            </h3>
            <div className="flex flex-wrap gap-2">
              {preferences.topics.map((topic) => (
                <span
                  key={topic}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 text-primary rounded-md text-sm font-medium border border-primary/20"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <Button variant="outline" onClick={onEdit} className="flex-1 gap-2">
          <Edit className="w-4 h-4" />
          Edit Selections
        </Button>
        <Button onClick={onStart} className="flex-1">Start Learning</Button>
      </div>

      <p className="text-sm text-center text-muted-foreground">
        Your personalized study session is ready to begin!
      </p>
    </div>
  );
}
