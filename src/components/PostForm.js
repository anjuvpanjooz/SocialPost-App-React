import React, { useState } from "react";
import { createPost } from "../api";
import "../App.css";

const PostForm = ({ onPostCreated }) => {
  const [text, setText] = useState("");
  const username = localStorage.getItem("username");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return alert("Post cannot be empty!");

    try {
      await createPost({ username, text });
      setText("");
      onPostCreated();
    } catch (err) {
      console.error(err);
      alert("Error creating post");
    }
  };

  return (
    <div className="card-post-form">
      {/* Header row */}
      <div className="post-form-header">
        <h3>Create Post</h3>

        <div className="feed-tabs">
          <button
            type="button"
            className="tab active"
            onClick={() =>
              document
                .getElementById("all-post-feed")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            All Posts
          </button>
        </div>
      </div>

      
      <form onSubmit={handleSubmit}>
        <textarea
          placeholder="What's on your mind?"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <div className="post-actions">
          <button type="submit">Post</button>
        </div>
      </form>
    </div>
  );
};

export default PostForm;
