import { motion } from 'framer-motion';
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
          <h2 className="pg-h2 text-foreground mb-4">
            {copy.title}
          </h2>
          <p className="text-lg text-[hsl(var(--text-secondary))] font-semibold">
            {copy.subtitle}
          </p>
        </div>

        <Link href="/trilha" className="pg-btn pg-btn-primary pg-btn-xl w-full sm:w-auto">
          {copy.start}
        </Link>

        <p className="text-sm text-[hsl(var(--text-secondary))] font-semibold">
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
          src={LANDING_ASSETS.showing}
          alt={copy.imageAlt}
          className="w-full max-w-xs object-contain"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>
    </section>
  );
}
