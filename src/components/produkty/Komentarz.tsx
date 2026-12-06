import { useState } from "react";
import styles from "./Komentarz.module.css";

export type User = {
  id: number;
  username: string;
  fullName: string;
};

export interface Comment {
  id: number;
  body: string;
  postId: number;
  likes: number;
  user: User;
}

type CommentProps = {
  comment: Comment;
};

export default function Komentarz({ comment }: CommentProps) {
  const [vote, setVote] = useState<"up" | "down" | null>(null);

  const likes = comment.likes + (vote === "up" ? 1 : vote === "down" ? -1 : 0);

  const handleLike = () => {
    setVote((prev) => (prev === "up" ? null : "up"));
  };

  const handleDislike = () => {
    setVote((prev) => (prev === "down" ? null : "down"));
  };

  return (
    <div className={styles["comment-container"]}>
      <strong>{comment.user.fullName}</strong>
      <p>{comment.body}</p>

      <button
        type="button"
        onClick={handleLike}
        className={`${styles["like-btn"]} ${styles.upvote} ${
          vote === "up" ? styles.active : ""
        }`}
      >
        <span className={styles["thumb-icon"]}>👍</span>
      </button>

      <button
        type="button"
        onClick={handleDislike}
        className={`${styles["like-button"]} ${styles["like-btn"]} ${styles.downvote} ${
          vote === "down" ? styles.active : ""
        }`}
      >
        <span className={styles["thumb-icon"]}>👎</span>
      </button>
      <span className={styles["like-counter"]}>{likes}</span>
      <p></p>
    </div>
  );
}
