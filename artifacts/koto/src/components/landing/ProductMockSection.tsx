import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { MaterialIcon, type MaterialIconName } from '@/components/ui/MaterialIcon';
import { useStrings } from '@/contexts/LocaleContext';
import type { Strings } from '@/strings';

type DemoModeId = keyof Strings['landing']['lessonDemo']['modes'];

const demoModes: { id: DemoModeId; icon: MaterialIconName }[] = [
  { id: 'quiz', icon: 'quiz' },
  { id: 'typing', icon: 'edit' },
  { id: 'listening', icon: 'headphones' },
];

export function ProductMockSection() {
  const copy = useStrings().landing.lessonDemo;
  return (
    <section className="py-16 md:py-24 space-y-12">
      <div className="text-center space-y-3">
        <h2 className="pg-h2 text-foreground">
          {copy.title}
        </h2>
        <p className="text-[hsl(var(--text-secondary))] font-semibold">
          {copy.subtitle}
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-2xl mx-auto"
      >
        {/* Large Quiz Mock */}
        <Card className="overflow-hidden">
          {/* Header with progress */}
          <div className="bg-pg-ice p-4 md:p-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-foreground">{copy.questionCount}</span>
              <span className="text-xs text-[hsl(var(--text-secondary))] font-semibold">Hiragana</span>
            </div>
            <div className="pg-progress" role="presentation">
              <span style={{ width: '10%' }} />
            </div>
          </div>

          {/* Content */}
          <CardContent className="p-6 md:p-8 space-y-8 text-center">
            <div>
              <p className="text-sm text-[hsl(var(--text-secondary))] font-semibold mb-4">{copy.prompt}</p>
              <div className="text-6xl font-bold text-primary font-japanese mb-2">
                「か」
              </div>
              <p className="text-xs text-[hsl(var(--text-secondary))] font-semibold">{copy.hint}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { opt: 'ka', correct: true },
                { opt: 'sa', correct: false },
                { opt: 'na', correct: false },
                { opt: 'ma', correct: false },
              ].map((item) => (
                <button
                  key={item.opt}
                  className={`py-5 rounded-2xl border-2 text-lg font-black ${
                    item.correct
                      ? 'border-pg-green-line bg-pg-green-wash text-pg-green-ink shadow-[0_4px_0_var(--pg-green-line)]'
                      : 'border-pg-line-2 bg-pg-surface text-foreground shadow-[0_4px_0_var(--pg-line-2)]'
                  }`}
                  disabled
                >
                  {item.opt}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-center gap-6 text-sm text-[hsl(var(--text-secondary))] font-semibold pt-4 border-t border-secondary">
              <div className="flex items-center gap-2">
                <MaterialIcon name="flash_on" className="text-orange-500" />
                <span>{copy.score}</span>
              </div>
              <div className="flex items-center gap-2">
                <MaterialIcon name="star" className="text-yellow-500" />
                <span>{copy.accuracy}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Mode examples below */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto pt-8">
        {demoModes.map((mode) => (
          <motion.div
            key={mode.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Card className="h-full">
              <CardContent className="p-4 text-center space-y-2">
                <MaterialIcon name={mode.icon} className="text-2xl text-primary mx-auto" />
                <h3 className="font-bold text-foreground text-sm">{copy.modes[mode.id].title}</h3>
                <p className="text-xs text-[hsl(var(--text-secondary))] font-semibold">{copy.modes[mode.id].description}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
