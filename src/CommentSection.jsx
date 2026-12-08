import React, { useEffect, useState } from "react";
import "./CommentSection.css";

const STORAGE_KEY = "portfolio_comments";

export default function CommentSection() {
  const [comments, setComments] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
    } catch {
      // Ignore storage quota errors
    }
  }, [comments]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;

    setComments([
      { ...form, date: new Date().toISOString() },
      ...comments,
    ]);

    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="comments" className="container my-4 my-md-5 section-anchor" data-aos="fade-up">
      <div className="theme-surface p-3 p-sm-4 p-md-5 rounded-4">
        <h2 className="section-heading mb-4">Leave a Comment</h2>

        <div className="row justify-content-center">
          <div className="col-12 col-lg-8">
            <form className="comment-form" onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-12 col-sm-6">
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    className="comment-input"
                    required
                  />
                </div>
                <div className="col-12 col-sm-6">
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Your Email"
                    className="comment-input"
                    required
                  />
                </div>
              </div>

              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Write your message..."
                className="comment-input"
                rows="4"
                required
              />

              <button type="submit" className="comment-btn">
                Post Comment
              </button>
            </form>

            <div className="comment-list">
              {comments.length === 0 ? (
                <p className="no-comments">No comments yet. Be the first to say hi!</p>
              ) : (
                comments.map((c, i) => (
                  <div key={i} className="comment-card">
                    <p className="comment-header">
                      <strong>{c.name}</strong> <span className="theme-muted small">({c.email})</span>
                    </p>
                    <p className="comment-text">{c.message}</p>
                    <span className="comment-date">
                      {new Date(c.date).toLocaleString()}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
