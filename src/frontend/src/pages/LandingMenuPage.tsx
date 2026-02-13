import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { SUBJECTS } from '@/lib/subjects';
import { BookOpen } from 'lucide-react';

export default function LandingMenuPage() {
  const navigate = useNavigate();

  const handleSubjectClick = (subjectId: string) => {
    navigate({ to: '/subject/$subjectId', params: { subjectId } });
  };

  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-4xl mx-auto text-center space-y-12">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex items-center justify-center gap-3 mb-6">
            <BookOpen className="w-12 h-12 text-primary" strokeWidth={2} />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight bg-gradient-to-br from-primary via-primary/90 to-primary/70 bg-clip-text text-transparent">
            STUDY.LEARN
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose your subject and start your personalized learning journey
          </p>
        </div>

        {/* Subject Buttons Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
          {SUBJECTS.map((subject) => (
            <Button
              key={subject.id}
              onClick={() => handleSubjectClick(subject.id)}
              variant="outline"
              size="lg"
              className="h-auto py-8 px-6 flex flex-col items-center gap-3 hover:bg-accent hover:border-primary/50 transition-all duration-200 hover:shadow-medium group"
            >
              <span className="text-4xl group-hover:scale-110 transition-transform duration-200">
                {subject.icon}
              </span>
              <div className="space-y-1">
                <div className="text-xl font-semibold">{subject.label}</div>
                <div className="text-sm text-muted-foreground font-normal">
                  {subject.description}
                </div>
              </div>
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
