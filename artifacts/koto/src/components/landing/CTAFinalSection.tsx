import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { LANDING_ASSETS } from '@/constants/landingAssets';
import { Link } from 'wouter';
import { useStrings } from '@/contexts/LocaleContext';

export function CTAFinalSection() {
  const copy = useStrings().landing.cta;
  return (
    <section className="py-12 md:py-20 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
      {/* Left: Copy */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="space-y-6"
      >
        <div>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
            {copy.title}
          </h2>
          <p className="text-lg text-text-secondary">
            {copy.subtitle}
          </p>
        </div>

        <Button asChild size="lg" className="bg-primary hover:bg-primary/90 w-full sm:w-auto">
          <Link href="/kana">{copy.start}</Link>
        </Button>

        <p className="text-sm text-text-secondary">
          {copy.reassurance}
        </p>
      </motion.div>

      {/* Right: Image */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: true }}
        className="flex justify-center"
      >
        <motion.img
          src={LANDING_ASSETS.ctaFinal}
          alt={copy.imageAlt}
          className="w-full max-w-xs object-contain"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>
    </section>
  );
}
