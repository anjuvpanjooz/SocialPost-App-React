import React, { useEffect, useState } from "react";
import PostForm from "../components/PostForm";
import Post from "../components/Post";
import { fetchPosts } from "../api";
import "../App.css";


const Feed = () => {
  const [posts, setPosts] = useState([]);

  const loadPosts = async () => {
    try {
      const res = await fetchPosts();
      setPosts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  return (
    <div id="all-post-feed" className="feed-container">
      
        <h1 className="heading">Social</h1>
      <PostForm onPostCreated={loadPosts} />
      <div className="filter-tabs">
        <button className="active">All Post</button>
      </div>

      <div className="posts-list">
        {posts.length === 0 && <p>No posts yet</p>}
        {posts.map((post) => (
          <Post key={post._id} post={post} refreshFeed={loadPosts} />
        ))}
      </div>
    </div>
  );
};

export default Feed;
