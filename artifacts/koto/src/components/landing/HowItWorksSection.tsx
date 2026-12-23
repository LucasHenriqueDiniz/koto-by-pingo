import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { MaterialIcon, type MaterialIconName } from '@/components/ui/MaterialIcon';
import { useStrings } from '@/contexts/LocaleContext';
import type { Strings } from '@/strings';

type StepId = keyof Strings['landing']['howItWorks']['steps'];

const steps: { id: StepId; number: string; icon: MaterialIconName }[] = [
  { id: 'choosePath', number: '1', icon: 'checklist' },
  { id: 'practice', number: '2', icon: 'flash_on' },
  { id: 'comeBack', number: '3', icon: 'trending_up' },
];

export function HowItWorksSection() {
  const copy = useStrings().landing.howItWorks;
  return (
    <section className="py-16 md:py-24 space-y-12">
      <div className="text-center space-y-3">
        <h2 className="pg-h2 text-foreground">
          {copy.title}
        </h2>
        <p className="text-[hsl(var(--text-secondary))] font-semibold max-w-xl mx-auto">
          {copy.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
        {steps.map((step, index) => (
          <motion.div
            key={step.number}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            viewport={{ once: true }}
            className="relative"
          >
            <Card className="h-full relative">
              {/* Step number badge */}
              <div className="absolute -top-5 left-6 grid place-items-center size-10 rounded-full border-2 border-pg-red-edge bg-pg-red text-white text-base font-black shadow-[0_3px_0_var(--pg-red-edge)]">
                {step.number}
              </div>

              <CardContent className="p-6 pt-8 space-y-4">
                <MaterialIcon
                  name={step.icon}
                  className="text-3xl text-primary"
                />
                <div className="space-y-2">
                  <h3 className="font-heading text-lg font-bold text-foreground">
                    {copy.steps[step.id].title}
                  </h3>
                  <p className="text-sm text-[hsl(var(--text-secondary))] font-semibold leading-relaxed">
                    {copy.steps[step.id].description}
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
