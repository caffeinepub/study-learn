import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { StudySessionResult } from './types';
import { getMasteryLevel, getMasteryColor } from './mastery';
import { Trophy, RotateCcw, Edit, TrendingUp, History } from 'lucide-react';
import { getPastSessions, formatSessionDate } from './pastSessions';

interface StudyResultsPanelProps {
  result: StudySessionResult;
  onStudyAgain: () => void;
  onEditSelections: () => void;
}

export default function StudyResultsPanel({
  result,
  onStudyAgain,
  onEditSelections
}: StudyResultsPanelProps) {
  const overallMastery = getMasteryLevel(result.accuracyPercent);
  const masteryColor = getMasteryColor(overallMastery);

  // Calculate per-topic mastery (simplified: same as overall for now)
  const topicMasteries = result.topics.map(topic => ({
    topic,
    mastery: overallMastery
  }));

  // Get recent sessions (last 3)
  const recentSessions = getPastSessions().slice(0, 3);

  return (
    <div className="space-y-6 py-4">
      {/* Accuracy Card */}
      <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
        <CardHeader className="text-center pb-4">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
              <Trophy className="w-8 h-8 text-primary" />
            </div>
          </div>
          <CardTitle className="text-3xl font-bold text-primary">
            {result.accuracyPercent}%
          </CardTitle>
          <p className="text-sm text-muted-foreground font-medium">Accuracy</p>
        </CardHeader>
        <CardContent className="text-center">
          <p className="text-lg font-semibold">
            {result.correctCount} / {result.totalCount} correct
          </p>
          {result.totalCount === 0 && (
            <p className="text-sm text-muted-foreground mt-2">
              No questions were answered in this session
            </p>
          )}
        </CardContent>
      </Card>

      {/* Mastery Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <TrendingUp className="w-5 h-5 text-primary" />
            Mastery Level
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Overall Mastery */}
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
              Overall - {result.subject}
            </h3>
            <Badge className={`${masteryColor} text-base px-4 py-2 font-semibold`}>
              {overallMastery}
            </Badge>
          </div>

          <Separator />

          {/* Per-Topic Mastery */}
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
              Topics ({result.topics.length})
            </h3>
            <div className="space-y-2">
              {topicMasteries.map(({ topic, mastery }) => {
                const color = getMasteryColor(mastery);
                return (
                  <div
                    key={topic}
                    className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                  >
                    <span className="text-sm font-medium">{topic}</span>
                    <Badge className={`${color} text-xs px-3 py-1`}>
                      {mastery}
                    </Badge>
                  </div>
                );
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Sessions */}
      {recentSessions.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <History className="w-5 h-5 text-primary" />
              Recent Sessions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {recentSessions.map((session, index) => (
                <div key={index}>
                  <div className="py-2 px-3 bg-muted/30 rounded-md">
                    <p className="text-sm font-medium">
                      {formatSessionDate(session.completionDate)} - {session.subject} - {session.accuracyPercent}%
                    </p>
                  </div>
                  {index < recentSessions.length - 1 && <Separator className="my-1" />}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col gap-3">
        <Button onClick={onStudyAgain} size="lg" className="gap-2">
          <RotateCcw className="w-4 h-4" />
          Study Again
        </Button>
        <Button variant="outline" onClick={onEditSelections} size="lg" className="gap-2">
          <Edit className="w-4 h-4" />
          Edit Selections
        </Button>
      </div>

      <p className="text-sm text-center text-muted-foreground">
        {result.accuracyPercent >= 75
          ? 'Great job! Keep up the excellent work!'
          : result.accuracyPercent >= 50
          ? 'Good progress! Practice more to improve your mastery.'
          : 'Keep practicing! Every study session helps you improve.'}
      </p>
    </div>
  );
}
