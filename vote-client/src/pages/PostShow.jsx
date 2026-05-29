import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchPost } from '../api';

const PostShow = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPost(id).then(data => {
      setPost(data);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, [id]);

  if (loading) return <div className="container"><div className="loader">Завантаження...</div></div>;
  if (!post) return <div className="container"><div className="error-msg">Пост не знайдено</div></div>;

  return (
    <article className="post-show-container fade-in">
      {post.image && (
        <div className="post-show-image-wrapper">
          <img src={post.image} alt={post.title} className="post-show-image" />
          <div className="post-show-image-overlay"></div>
        </div>
      )}
      <div className="container post-show-content-wrapper">
        <div className="post-show-header">
          <Link to="/" className="back-link">← Назад до статей</Link>
          <span className="post-category tag">{post.category}</span>
          <h1 className="post-show-title">{post.title}</h1>
          <div className="post-show-meta">
            <span className="post-date">{new Date(post.created_at).toLocaleDateString('uk-UA', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </div>
        </div>
        <div className="post-show-body">
          <p className="post-show-lead">{post.short_description}</p>
          <div className="post-show-text">
            {post.full_text.split('\n').map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
};

export default PostShow;
