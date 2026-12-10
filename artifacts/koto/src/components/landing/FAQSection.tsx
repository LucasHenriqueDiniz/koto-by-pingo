import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { useStrings } from '@/contexts/LocaleContext';
import type { Strings } from '@/strings';

type FaqKey = keyof Strings['landing']['faq']['items'];

/** The accordion value of each question, in display order; the text comes from the catalogue. */
const faqs: { id: string; key: FaqKey }[] = [
  { id: '1', key: 'cost' },
  { id: '2', key: 'internet' },
  { id: '3', key: 'whereToStart' },
  { id: '4', key: 'dailyTime' },
  { id: '5', key: 'savedProgress' },
  { id: '6', key: 'level' },
];

export function FAQSection() {
  const copy = useStrings().landing.faq;
  return (
    <section className="py-12 md:py-20 space-y-8 max-w-2xl mx-auto">
      <div className="text-center space-y-2">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
          {copy.title}
        </h2>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <Accordion type="single" collapsible className="w-full space-y-2">
          {faqs.map((faq) => (
            <AccordionItem
              key={faq.id}
              value={faq.id}
              className="border-2 rounded-lg px-4"
            >
              <AccordionTrigger className="hover:no-underline hover:text-primary">
                <span className="font-medium text-left">{copy.items[faq.key].question}</span>
              </AccordionTrigger>
              <AccordionContent className="text-text-secondary">
                {copy.items[faq.key].answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </motion.div>
    </section>
  );
}
