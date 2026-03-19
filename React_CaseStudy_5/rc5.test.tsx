/**
 * File: rc5.test.tsx
 * Demonstrates:
 * - Component rendering test
 * - Event testing
 * - Hook logic validation
 * - Edge case testing
 * - Integration testing
 */

import React from "react";
import { render, screen, fireEvent, renderHook, act } from "@testing-library/react";
import "@testing-library/jest-dom";
import { ArticleCard, ArticleApproval, CommentBox, useApproval } from "./rc5";

/* ===============================
   ARTICLE CARD TESTS
================================ */

describe("ArticleCard Component", () => {
  test("renders article title and author", () => {
    render(
      <ArticleCard
        title="Breaking News"
        author="Jane Doe"
        onApprove={() => {}}
      />
    );

    expect(screen.getByText("Breaking News")).toBeInTheDocument();
    expect(screen.getByText("By Jane Doe")).toBeInTheDocument();
  });

  test("calls onApprove when clicked", () => {
    const mockFn = jest.fn();

    render(
      <ArticleCard
        title="Test"
        author="John"
        onApprove={mockFn}
      />
    );

    fireEvent.click(screen.getByText("Approve"));

    expect(mockFn).toHaveBeenCalled();
    expect(mockFn).toHaveBeenCalledTimes(1);
  });

  // Edge case: empty strings
  test("handles empty title and author gracefully", () => {
    render(
      <ArticleCard
        title=""
        author=""
        onApprove={() => {}}
      />
    );

    expect(screen.getByRole("button", { name: /approve/i })).toBeInTheDocument();
  });
});

/* ===============================
   USE APPROVAL HOOK TESTS
================================ */

describe("useApproval Hook", () => {
  test("initializes with approved as false", () => {
    const { result } = renderHook(() => useApproval());
    
    expect(result.current.approved).toBe(false);
  });

  test("sets approved to true when approve is called", () => {
    const { result } = renderHook(() => useApproval());
    
    expect(result.current.approved).toBe(false);
    
    act(() => {
      result.current.approve();
    });
    
    expect(result.current.approved).toBe(true);
  });

  test("approve can be called multiple times safely", () => {
    const { result } = renderHook(() => useApproval());
    
    act(() => {
      result.current.approve();
      result.current.approve();
    });
    
    expect(result.current.approved).toBe(true);
  });
});

/* ===============================
   APPROVAL WORKFLOW TEST
================================ */

describe("ArticleApproval Integration", () => {
  test("shows Approved! after clicking approve", () => {
    render(
      <ArticleApproval
        article={{ title: "Test", author: "Editor" }}
      />
    );

    fireEvent.click(screen.getByText("Approve"));

    expect(screen.getByText("Approved!")).toBeInTheDocument();
  });

  test("does not show Approved! initially", () => {
    render(
      <ArticleApproval
        article={{ title: "Test", author: "Editor" }}
      />
    );

    expect(screen.queryByText("Approved!")).not.toBeInTheDocument();
  });

  // Edge case: special characters in article data
  test("handles special characters in article title", () => {
    render(
      <ArticleApproval
        article={{ title: "Test & <Special> 'Chars'", author: "Editor" }}
      />
    );

    expect(screen.getByText("Test & <Special> 'Chars'")).toBeInTheDocument();
  });
});

/* ===============================
   COMMENT BOX TESTS
================================ */

describe("CommentBox Component", () => {
  test("posts comment and clears input", () => {
    const mockPost = jest.fn();

    render(<CommentBox onPost={mockPost} />);

    const input = screen.getByPlaceholderText("Write comment");

    fireEvent.change(input, {
      target: { value: "Nice article!" }
    });

    fireEvent.click(screen.getByText("Post"));

    expect(mockPost).toHaveBeenCalledWith("Nice article!");
    expect((input as HTMLInputElement).value).toBe("");
  });

  // Edge case: empty comment
  test("does not post empty comment", () => {
    const mockPost = jest.fn();

    render(<CommentBox onPost={mockPost} />);

    fireEvent.click(screen.getByText("Post"));

    expect(mockPost).not.toHaveBeenCalled();
  });

  // Edge case: whitespace-only comment
  test("does not post whitespace-only comment", () => {
    const mockPost = jest.fn();

    render(<CommentBox onPost={mockPost} />);

    const input = screen.getByPlaceholderText("Write comment");

    fireEvent.change(input, {
      target: { value: "   " }
    });

    fireEvent.click(screen.getByText("Post"));

    expect(mockPost).not.toHaveBeenCalled();
  });

  // Edge case: long comment
  test("handles long comments correctly", () => {
    const mockPost = jest.fn();
    const longComment = "A".repeat(500);

    render(<CommentBox onPost={mockPost} />);

    const input = screen.getByPlaceholderText("Write comment");

    fireEvent.change(input, {
      target: { value: longComment }
    });

    fireEvent.click(screen.getByText("Post"));

    expect(mockPost).toHaveBeenCalledWith(longComment);
  });

  test("input updates correctly on change", () => {
    render(<CommentBox onPost={() => {}} />);

    const input = screen.getByPlaceholderText("Write comment") as HTMLInputElement;

    fireEvent.change(input, {
      target: { value: "Test comment" }
    });

    expect(input.value).toBe("Test comment");
  });
});
