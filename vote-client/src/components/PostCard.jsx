import React from 'react';
import { Link } from 'react-router-dom';

const PostCard = ({ post }) => {
  return (
    <Link to={`/posts/${post.id}`} className="post-card fade-in-up">
      {post.image && (
        <div className="post-card-image-wrapper">
          <img src={post.image} alt={post.title} className="post-image" />
        </div>
      )}
      <div className="post-content">
        <span className="post-category tag">{post.category}</span>
        <h3 className="post-title">{post.title}</h3>
        <p className="post-date">{new Date(post.created_at).toLocaleDateString('uk-UA', { year: 'numeric', month: 'short', day: 'numeric' })}</p>
        <p className="post-desc">{post.short_description}</p>
        <span className="read-more">Читати далі →</span>
      </div>
    </Link>
  );
};

export default PostCard;
