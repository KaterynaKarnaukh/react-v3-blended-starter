import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import PostPreviewClient from './PostPreview.client';

import { fetchPostById } from '@/lib/api';


interface Props {
  params: Promise<{ id: string }>;
}

export default async function PostPreview({ params }: Props) {
  const { id } = await params;
  const idNum = Number(id);

  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ['posts', idNum],
    queryFn: () => fetchPostById(idNum),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <PostPreviewClient />
    </HydrationBoundary>
  );
}
