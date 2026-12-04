import { transit } from '@/lib/site';
import { CarFront, TrainFront, CircleParking, Check } from 'lucide-react';

type TransitItem = {
  icon: typeof CarFront;
  data: {
    title: string;
    detail: string;
    points: string[];
    station?: string;
  };
};

const items: TransitItem[] = [
  { icon: CarFront, data: transit.valet },
  { icon: TrainFront, data: transit.metro },
  { icon: CircleParking, data: transit.parking },
];

export function TransitGuide() {
  return (
    <section id="transit" className="mx-auto w-full max-w-6xl px-4 pb-4 md:pb-6">
      <h3 className="font-display text-2xl font-semibold text-primary md:text-3xl">
        Getting here & parking
      </h3>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(({ icon: Icon, data }) => (
          <article
            key={data.title}
            className="flex flex-col rounded-2xl border border-border bg-card p-5 shadow-sm"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
              <Icon className="h-5 w-5 text-primary" />
            </span>
            <h4 className="mt-3 font-display text-lg font-semibold text-primary">
              {data.title}
              {data.station ? (
                <span className="block text-sm font-normal text-muted-foreground">
                  {data.station}
                </span>
              ) : null}
            </h4>
            <p className="mt-2 text-sm text-muted-foreground">{data.detail}</p>
            <ul className="mt-3 space-y-1.5">
              {data.points.map((p) => (
                <li key={p} className="flex items-center gap-2 text-sm font-medium">
                  <Check className="h-3.5 w-3.5 shrink-0 text-primary" /> {p}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
