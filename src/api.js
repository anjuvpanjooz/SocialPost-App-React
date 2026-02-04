import axios from "axios";

const API = "http://localhost:5000/api";

// Auth
export const signup = (data) => axios.post(`${API}/user/signup`, data);
export const login = (data) => axios.post(`${API}/user/login`, data);

// Posts
export const createPost = (data) => axios.post(`${API}/post/create`, data);
export const fetchPosts = () => axios.get(`${API}/post/feed`);
export const likePost = (postId, username) =>
  axios.put(`${API}/post/like/${postId}`, { username });
export const commentPost = (postId, data) =>
  axios.post(`${API}/post/comment/${postId}`, data);
