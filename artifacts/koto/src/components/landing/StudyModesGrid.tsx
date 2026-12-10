import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { Card, CardContent } from '@/components/ui/card';
import { useStrings } from '@/contexts/LocaleContext';
import type { Strings } from '@/strings';

export interface StudyMode {
  id: keyof Strings['landing']['studyModes'];
  icon: string;
}

const modes: StudyMode[] = [
  { id: 'typing', icon: 'edit' },
  { id: 'flashcards', icon: 'collections' },
  { id: 'quiz', icon: 'quiz' },
  { id: 'listening', icon: 'headphones' },
  { id: 'matching', icon: 'shuffle' },
  { id: 'wordBuilder', icon: 'construction' },
  { id: 'tracing', icon: 'draw' },
];

export interface StudyModesGridProps {
  className?: string;
}

export function StudyModesGrid({ className = '' }: StudyModesGridProps) {
  const labels = useStrings().landing.studyModes;
  return (
    <div className={`grid grid-cols-4 md:grid-cols-7 gap-3 ${className}`}>
      {modes.map((mode) => (
        <Card key={mode.id} className="border-2 hover:border-primary transition-colors">
          <CardContent className="p-4 flex flex-col items-center gap-2 text-center">
            <MaterialIcon
              name={mode.icon}
              className="text-2xl text-primary"
            />
            <p className="text-xs font-medium text-foreground">{labels[mode.id]}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
