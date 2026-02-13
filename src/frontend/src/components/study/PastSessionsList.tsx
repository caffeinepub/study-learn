import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { History } from 'lucide-react';
import { getPastSessions, formatSessionDate } from './pastSessions';

export default function PastSessionsList() {
  const sessions = getPastSessions();

  if (sessions.length === 0) {
    return null;
  }

  return (
    <Card className="shadow-medium">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <History className="w-5 h-5 text-primary" />
          Past Sessions
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="max-h-[300px]">
          <div className="space-y-2">
            {sessions.map((session, index) => (
              <div key={index}>
                <div className="py-2 px-3 hover:bg-muted/50 rounded-md transition-colors">
                  <p className="text-sm font-medium">
                    {formatSessionDate(session.completionDate)} - {session.subject} - {session.accuracyPercent}%
                  </p>
                </div>
                {index < sessions.length - 1 && <Separator className="my-1" />}
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
