import Modal from "../Modal/Modal";
import PostList from "../PostList/PostList";
import SearchBox from "../SearchBox/SearchBox";
import Pagination from "../Pagination/Pagination";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import css from "./App.module.css";
import { fetchPosts } from "../../services/postService";
import { useState } from "react";
import { useDebouncedCallback } from "use-debounce";
import { Post } from "../../types/post";
import CreatePostForm from "../CreatePostForm/CreatePostForm";
import EditPostForm from "../EditPostForm/EditPostForm";

export default function App() {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCreatePost, setIsCreatePost] = useState(false);
  const [isEditPost, setIsEditPost] = useState(false);
  const [editedPost, setEditedPost] = useState<Post | null>(null);

  const { data } = useQuery({
    queryKey: ["post", searchQuery, currentPage],
    queryFn: () => fetchPosts(searchQuery, currentPage),
    placeholderData: keepPreviousData,
  });

  const posts = data?.posts ?? [];
  const totalPage = data?.totalCount ? Math.ceil(data?.totalCount / 8) : 0;

  const handleSearch = useDebouncedCallback((searchText) => {
    setSearchQuery(searchText);
    setCurrentPage(1);
  }, 1000);

  const toggleModal = () => setIsModalOpen(!isModalOpen);

  const toggleCreatePost = () => setIsCreatePost(!isCreatePost);

  const toggleEditPost = () => setIsEditPost(!isEditPost);

  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox onSearch={handleSearch} />
        {totalPage > 1 && (
          <Pagination
            totalPages={totalPage}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />
        )}
        <button
          className={css.button}
          onClick={() => {
            toggleModal();
            toggleCreatePost();
          }}
        >
          Create post
        </button>
      </header>
      {isModalOpen && (
        <Modal
          onClose={() => {
            setIsModalOpen(false);
            setIsCreatePost(false);
          }}
        >
          {isCreatePost && (
            <CreatePostForm
              onClose={() => {
                toggleModal();
                toggleCreatePost();
              }}
            />
          )}
          {editedPost && (
            <EditPostForm
              editedPost={editedPost}
              onClose={() => {
                toggleModal();
                toggleEditPost();
              }}
            />
          )}
        </Modal>
      )}

      {posts && (
        <PostList posts={posts} onClose={toggleModal} onSelect={(post) => setEditedPost(post)} />
      )}
    </div>
  );
}
