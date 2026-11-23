import { GravityStarsBackground } from '@/components/animate-ui/backgrounds/gravity-stars';
import { StarsBackground } from '@/components/animate-ui/backgrounds/stars';

export default function ExpPage() {
  return (
    <section className="relative h-[480px] overflow-hidden">
      <StarsBackground className="absolute inset-0" />
    </section>
  );
}

