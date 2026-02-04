import { useState } from "react";
import { FaHeart, FaComment } from "react-icons/fa";
import axios from "axios";

export default function Post({ post, refreshFeed }) {
  const [showCommentBox, setShowCommentBox] = useState(false);
  const [comment, setComment] = useState("");
  const [likes, setLikes] = useState(post.likes || 0);
  const [commentsCount, setCommentsCount] = useState(post.comments || 0);

  const username = localStorage.getItem("username");

  
  const handleLike = async () => {
    try {
      await axios.put(`http://localhost:5000/api/post/like/${post._id}`, { username });
      // Optimistic UI update
      setLikes((prev) => prev + 1);
    } catch (err) {
      console.error("Like error:", err);
    }
  };

  
  const handleComment = async () => {
    try {
      if (!comment.trim()) return;

      await axios.post(`http://localhost:5000/api/post/comment/${post._id}`, {
        username,
        text: comment
      });

      setComment("");           
      setShowCommentBox(false); 
      setCommentsCount(prev => prev + 1); 
    } catch (err) {
      console.error("Comment error:", err);
      alert("Failed to add comment");
    }
  };

  return (
    <div className="post-card">
      <h4>{post.username}</h4>
      <p>{post.text}</p>

      <div className="post-icons">
        <button className="icon-btn" onClick={handleLike}>
          <FaHeart /> {likes}
        </button>

        <button className="icon-btn" onClick={() => setShowCommentBox(!showCommentBox)}>
          <FaComment /> {commentsCount}
        </button>
      </div>

      {/* Show comment input only when icon clicked */}
      {showCommentBox && (
        <div className="comment-box">
          <input
            placeholder="Write a comment..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
          <button onClick={handleComment}>Post</button>
        </div>
      )}
    </div>
  );
}
