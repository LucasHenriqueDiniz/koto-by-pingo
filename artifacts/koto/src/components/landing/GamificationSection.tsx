import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { LANDING_ASSETS } from '@/constants/landingAssets';
import { useStrings } from '@/contexts/LocaleContext';

export function GamificationSection() {
  const copy = useStrings().landing.gamification;
  return (
    <section className="py-12 md:py-20 space-y-8">
      <div className="text-center space-y-2">
        <h2 className="pg-h2 text-foreground">
          {copy.title}
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Left: Components */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          {/* Progress */}
          <Card>
            <CardContent className="p-6 space-y-3">
              <div className="text-sm font-medium text-foreground">
                {copy.hiraganaMastered}
              </div>
              <div className="pg-progress" role="presentation">
                <span style={{ width: '71%' }} />
              </div>
            </CardContent>
          </Card>

          {/* Review */}
          <Card>
            <CardContent className="p-6 space-y-3">
              <div className="text-sm font-medium text-foreground">
                {copy.reviewTitle}
              </div>
              <div className="flex gap-2 font-japanese text-2xl text-primary">
                <span>ぬ</span>
                <span>め</span>
                <span>ソ</span>
                <span>ン</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Right: Image */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <div className="relative w-full max-w-sm aspect-square flex items-center justify-center">
            <motion.img
              src={LANDING_ASSETS.laptop}
              alt={copy.imageAlt}
              className="w-full max-w-xs object-contain"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </div>

      <div className="text-center">
        <p className="text-lg text-[hsl(var(--text-secondary))] font-semibold font-medium">
          {copy.closing}
        </p>
      </div>
    </section>
  );
}
