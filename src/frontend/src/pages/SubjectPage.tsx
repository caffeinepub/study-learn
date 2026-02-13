import { useNavigate, useParams } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getSubjectById } from '@/lib/subjects';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { useState } from 'react';
import StudyQuestionnaireDialog from '@/components/study/StudyQuestionnaireDialog';
import PastSessionsList from '@/components/study/PastSessionsList';

export default function SubjectPage() {
  const { subjectId } = useParams({ from: '/subject/$subjectId' });
  const navigate = useNavigate();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  const subject = getSubjectById(subjectId);

  if (!subject) {
    return (
      <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Subject Not Found</CardTitle>
            <CardDescription>The subject you're looking for doesn't exist.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => navigate({ to: '/' })} variant="outline">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-8rem)] px-4 py-12">
      <div className="container max-w-4xl mx-auto space-y-8">
        {/* Back Button */}
        <Button
          onClick={() => navigate({ to: '/' })}
          variant="ghost"
          className="gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Subjects
        </Button>

        {/* Subject Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center">
            <span className="text-6xl">{subject.icon}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold">{subject.label}</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {subject.description}
          </p>
        </div>

        {/* Main Card */}
        <Card className="shadow-medium">
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-2xl">Ready to Learn?</CardTitle>
            <CardDescription className="text-base">
              Customize your study session by selecting your grade level and topics of interest
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Topics Preview */}
            <div className="space-y-3">
              <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                Available Topics
              </h3>
              <div className="flex flex-wrap gap-2">
                {subject.topics.slice(0, 6).map((topic) => (
                  <span
                    key={topic}
                    className="px-3 py-1.5 bg-secondary text-secondary-foreground rounded-md text-sm font-medium"
                  >
                    {topic}
                  </span>
                ))}
                {subject.topics.length > 6 && (
                  <span className="px-3 py-1.5 bg-muted text-muted-foreground rounded-md text-sm font-medium">
                    +{subject.topics.length - 6} more
                  </span>
                )}
              </div>
            </div>

            {/* Start Button */}
            <div className="pt-4">
              <Button
                onClick={() => setIsDialogOpen(true)}
                size="lg"
                className="w-full text-lg h-14 gap-2 shadow-soft"
              >
                <BookOpen className="w-5 h-5" />
                Start Studying
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Past Sessions List */}
        <PastSessionsList />
      </div>

      {/* Study Questionnaire Dialog */}
      <StudyQuestionnaireDialog
        subject={subject}
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
      />
    </div>
  );
}
