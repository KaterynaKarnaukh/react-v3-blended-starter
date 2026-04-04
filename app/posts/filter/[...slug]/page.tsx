import { fetchPosts } from '@/lib/api';

import PostsClient from './Posts.client';

import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';

interface Props {
  params: Promise<{ slug: string[] }>;
}
export default async function PostsPage({ params }: Props) {
  const { slug } = await params;
  const userId: string = slug[0];

  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ['posts', '', 1, userId],
    queryFn: () =>
      fetchPosts({
        searchText: '',
        page: 1,
        ...(userId === 'All' ? undefined : { userId: userId }),
      }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <PostsClient userId={userId} />
    </HydrationBoundary>
  );
}
