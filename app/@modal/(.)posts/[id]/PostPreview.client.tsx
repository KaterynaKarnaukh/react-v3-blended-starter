'use client';

import Modal from '@/components/Modal/Modal';
import css from './PostPreview.module.css';

import { useParams, useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';

import { fetchPostById, fetchUserById } from '@/lib/api';

import { useEffect, useState } from 'react';
import { User } from '@/types/user';

export default function PostPreviewClient() {
  const { id } = useParams<{ id: string }>();
  const idNum = Number(id);

  const router = useRouter();
  const [userObject, setUserObject] = useState<User | null>(null);

  const {
    data: post,
    error,
    isLoading,
  } = useQuery({
    queryKey: ['posts', idNum],
    queryFn: () => fetchPostById(idNum),
    refetchOnMount: false,
  });

  const handleClickBack = () => {
    router.back();
  };

  useEffect(() => {
    if (!post) return;

    const fn = async () => {
      const user = await fetchUserById(post.userId);
      setUserObject(user);
    };
    fn();
  }, [post]);

  if (isLoading) {
    return <p>Loading ...</p>;
  }

  if (error) {
    return <p>ERROR {error.message}</p>;
  }

  return (
    <>
      {post && (
        <Modal onClose={handleClickBack}>
          <div className={css.container}>
            <div className={css.item}>
              <button onClick={handleClickBack} className={css.backBtn}>
                ← Back
              </button>

              <div className={css.post}>
                <div className={css.wrapper}>
                  <div className={css.header}>
                    <h2>{post.title}</h2>
                  </div>

                  <p className={css.content}>{post.body}</p>
                </div>
                {userObject && <p className={css.user}>Author: {userObject.name}</p>}
              </div>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
}
