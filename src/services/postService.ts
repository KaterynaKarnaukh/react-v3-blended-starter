import axios from "axios";

import type { Post } from "../types/post";

axios.defaults.baseURL = "https://jsonplaceholder.typicode.com";

export const fetchPosts = async (
  searchText: string,
  page: number
): Promise<{ posts: Post[]; totalCount: number }> => {
  const response = await axios.get<Post[]>("/posts", {
    params: { _page: page, _limit: 8, ...(searchText !== "" && { q: searchText }) },
  });
  const totalCount = response.headers["x-total-count"];
  return {
    posts: response.data,
    totalCount: totalCount,
  };
};

interface newPostContent {
  title: string;
  body: string;
}

export const createPost = async (newPost: newPostContent) => {
  const response = await axios.post("/posts", newPost);
  return response.data;
};

export const editPost = async (newDataPost: Post) => {
  const response = await axios.patch(`/posts/${newDataPost.id}`, newDataPost);
  return response.data;
};

export const deletePost = async (postId: number) => {
  const response = await axios.delete(`/posts/${postId}`);

  return response.data;
};
