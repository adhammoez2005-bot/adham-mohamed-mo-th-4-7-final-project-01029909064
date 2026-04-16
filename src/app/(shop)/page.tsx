import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import { getProducts, getCategories } from '@/services/productService';
import HomeClient from './HomeClient';

export const revalidate = 3600; // SSG/ISR: Revalidate every hour

export default async function HomePage() {
  const queryClient = new QueryClient();

  // Prefetch data for SEO and Performance
  await Promise.all([
    queryClient.prefetchQuery({ queryKey: ['products'], queryFn: () => getProducts(40) }),
    queryClient.prefetchQuery({ queryKey: ['categories'], queryFn: getCategories }),
  ]);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <HomeClient />
    </HydrationBoundary>
  );
}
