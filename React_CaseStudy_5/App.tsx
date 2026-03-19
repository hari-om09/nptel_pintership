/**
 * NewsFleet Dashboard Demo App
 * Demonstrates the styled components in action
 */

import React, { useState } from "react";
import { ArticleApproval, CommentBox } from "./rc5";
import "./rc5.css";

interface Comment {
  id: number;
  text: string;
  timestamp: Date;
}

const App: React.FC = () => {
  const [comments, setComments] = useState<Comment[]>([]);

  const handlePostComment = (text: string) => {
    const newComment: Comment = {
      id: Date.now(),
      text,
      timestamp: new Date()
    };
    setComments([...comments, newComment]);
  };

  // Sample articles for the dashboard
  const articles = [
    {
      title: "Breaking: Tech Giant Announces Revolutionary AI Platform",
      author: "Sarah Johnson"
    },
    {
      title: "Global Climate Summit Reaches Historic Agreement",
      author: "Michael Chen"
    },
    {
      title: "Local Community Rallies for Education Reform",
      author: "Emily Rodriguez"
    }
  ];

  return (
    <div className="newsfleet-dashboard">
      {/* Dashboard Header */}
      <header className="dashboard-header">
        <h1>NewsFleet Dashboard</h1>
        <p>Real-Time Newsroom Management System</p>
      </header>

      {/* Articles Grid */}
      <div className="articles-grid">
        {articles.map((article, index) => (
          <ArticleApproval key={index} article={article} />
        ))}
      </div>

      {/* Comment Section */}
      <section>
        <CommentBox onPost={handlePostComment} />
        
        {comments.length > 0 && (
          <div style={{ marginTop: "2rem" }}>
            <h3 style={{ 
              fontSize: "1.25rem", 
              fontWeight: 600, 
              marginBottom: "1rem",
              color: "var(--gray-700)"
            }}>
              Recent Comments ({comments.length})
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {comments.map((comment) => (
                <div 
                  key={comment.id}
                  style={{
                    background: "white",
                    padding: "1rem",
                    borderRadius: "0.5rem",
                    border: "1px solid var(--gray-200)",
                    boxShadow: "var(--shadow-sm)"
                  }}
                >
                  <p style={{ 
                    color: "var(--gray-800)",
                    marginBottom: "0.5rem"
                  }}>
                    {comment.text}
                  </p>
                  <small style={{ 
                    color: "var(--gray-500)",
                    fontSize: "0.8rem"
                  }}>
                    {comment.timestamp.toLocaleTimeString()}
                  </small>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer style={{ 
        marginTop: "3rem", 
        paddingTop: "2rem",
        borderTop: "1px solid var(--gray-200)",
        textAlign: "center",
        color: "var(--gray-500)",
        fontSize: "0.875rem"
      }}>
        <p>NewsFleet © 2026 | Real-Time Newsroom Dashboard</p>
        <p style={{ marginTop: "0.5rem" }}>
          Built with React, TypeScript & Professional Testing Practices
        </p>
      </footer>
    </div>
  );
};

export default App;
