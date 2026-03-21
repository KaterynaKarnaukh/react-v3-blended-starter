import Modal from "../Modal/Modal";
import PostList from "../PostList/PostList";
import SearchBox from "../SearchBox/SearchBox";
import Pagination from "../Pagination/Pagination";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import css from "./App.module.css";
import { fetchPosts } from "../../services/postService";
import { useState } from "react";
import { useDebouncedCallback } from "use-debounce";
export default function App() {

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const {data} = useQuery({
    queryKey: ['post', searchQuery, currentPage],
    queryFn: () => fetchPosts(searchQuery, currentPage),
    placeholderData: keepPreviousData,
  })

  const posts = data?.posts ?? [];
  const totalPage = data?.totalCount ?  Math.ceil(data?.totalCount / 8): 0;
  
  const handleSearch = useDebouncedCallback(
    (searchText) => {
      setSearchQuery(searchText)
      setCurrentPage(1)
    }, 1000
  )

  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox onSearch={handleSearch}/>
        <Pagination totalPages={totalPage} currentPage={currentPage} onPageChange={setCurrentPage} />
        <button className={css.button}>Create post</button>
      </header>
      {isModalOpen && <Modal>Hello{/* Передати через children компонент CreatePostForm або EditPostForm */}</Modal>}
      
      {posts && <PostList posts = {posts} onClose={() => setIsModalOpen(!isModalOpen)}/>}
      
    </div>
  );
}
