/**
 * React Case Study
 * File: rc5.tsx
 * Topic: Testing & Debugging React Apps
 * Project: NewsFleet – Real-Time Newsroom Dashboard
 *
 * Demonstrates:
 * - Type-safe props
 * - Testable component architecture
 * - Clean separation of UI and logic
 */

import React, { useState } from "react";
import "./rc5.css";

/* ===============================
   ARTICLE CARD COMPONENT
================================ */

export interface ArticleCardProps {
  title: string;
  author: string;
  onApprove: () => void;
}

export const ArticleCard: React.FC<ArticleCardProps> = ({
  title,
  author,
  onApprove
}) => (
  <div className="article-card">
    <h2>{title}</h2>
    <p>By {author}</p>
    <button onClick={onApprove}>Approve</button>
  </div>
);

/* ===============================
   APPROVAL HOOK
================================ */

export function useApproval() {
  const [approved, setApproved] = useState<boolean>(false);

  const approve = () => setApproved(true);

  return { approved, approve };
}

/* ===============================
   ARTICLE APPROVAL CONTAINER
================================ */

interface Article {
  title: string;
  author: string;
}

export const ArticleApproval: React.FC<{ article: Article }> = ({
  article
}) => {
  const { approved, approve } = useApproval();

  return (
    <div className="article-approval">
      <ArticleCard
        title={article.title}
        author={article.author}
        onApprove={approve}
      />
      {approved && <span className="approval-badge">Approved!</span>}
    </div>
  );
};

/* ===============================
   COMMENT BOX (CHALLENGE)
================================ */

interface CommentBoxProps {
  onPost: (comment: string) => void;
}

export const CommentBox: React.FC<CommentBoxProps> = ({
  onPost
}) => {
  const [text, setText] = useState<string>("");

  const handlePost = () => {
    if (!text.trim()) return;
    onPost(text);
    setText(""); // clear after post
  };

  return (
    <div className="comment-box">
      <div className="comment-box-header">Add Comment</div>
      <input
        value={text}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setText(e.target.value)
        }
        placeholder="Write comment"
      />
      <button onClick={handlePost}>Post</button>
    </div>
  );
};
