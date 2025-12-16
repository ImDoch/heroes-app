import type { Hero } from '../types/hero.interface';
import { HeroGridCard } from './HeroGridCard';

interface Props {
  heroes: Hero[];
}

export const HeroGrid = ({ heroes }: Props) => {
  return (
    <div className="grid gap-8 my-8 grid-cols-[repeat(auto-fit,minmax(250px,340px))] justify-center">
      {heroes.map((hero) => (
        <HeroGridCard key={hero.id} hero={hero} />
      ))}
    </div>
  );
};
