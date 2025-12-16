import { CustomJumbotron } from '@/components/custom/CustomJumbotron';
import { SearchControls } from './ui/SearchControls';
import { HeroStats } from '@/heroes/components/HeroStats';
import { CustomBreadcrumbs } from '@/components/custom/CustomBreadcrumbs';
import { useSearchParams } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import { searchHeroesAction } from '@/heroes/actions/search-heroes.action';
import { HeroGrid } from '@/heroes/components/HeroGrid';

export const SearchPage = () => {
  const [searchParams] = useSearchParams();

  const name = searchParams.get('name') ?? undefined;
  // const team = searchParams.get('team') ?? undefined;
  // const category = searchParams.get('category') ?? undefined;
  // const universe = searchParams.get('universe') ?? undefined;
  // const status = searchParams.get('status') ?? undefined;
  const strength = searchParams.get('strength') ?? undefined;

  const { data: heroes = [] } = useQuery({
    queryKey: ['search-heroes', { name, strength }],
    queryFn: () => searchHeroesAction({ name, strength }),
    staleTime: 1000 * 60 * 5,
  });

  return (
    <>
      <CustomJumbotron
        title="Busqueda de SuperHéroes"
        description="Descubre, explora y administra super héroes y villanos"
      />

      <CustomBreadcrumbs currentPage="Search Heroes" />

      <HeroStats />

      <SearchControls />

      <HeroGrid heroes={heroes} />
    </>
  );
};

export default SearchPage;
