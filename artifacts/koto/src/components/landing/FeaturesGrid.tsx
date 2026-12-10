import { Card, CardContent } from '@/components/ui/card';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { useStrings } from '@/contexts/LocaleContext';
import type { Strings } from '@/strings';

type FeatureId = keyof Strings['landing']['features']['items'];

interface Feature {
  id: FeatureId;
  icon: string;
}

const features: Feature[] = [
  { id: 'focus', icon: 'target' },
  { id: 'noSignUp', icon: 'cloud_off' },
  { id: 'accuracy', icon: 'emoji_events' },
  { id: 'language', icon: 'language' },
  { id: 'modes', icon: 'library_books' },
  { id: 'charts', icon: 'trending_up' },
];

export function FeaturesGrid() {
  const copy = useStrings().landing.features;
  return (
    <section className="py-12 md:py-20 space-y-8">
      <div className="text-center space-y-2">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
          {copy.title}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature) => (
          <Card
            key={feature.id}
            className="border-2 hover:border-primary hover:bg-accent/30 transition-all hover:-translate-y-1 cursor-default"
          >
            <CardContent className="p-6 space-y-3">
              <div className="flex items-start gap-4">
                <MaterialIcon
                  name={feature.icon}
                  className="text-3xl text-primary flex-shrink-0 mt-1"
                />
                <div className="space-y-2 flex-1">
                  <h3 className="font-heading text-lg font-bold text-foreground">
                    {copy.items[feature.id].title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {copy.items[feature.id].description}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
