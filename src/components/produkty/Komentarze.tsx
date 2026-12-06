import { useState, useEffect } from "react";
import Komentarz, { type Comment } from "./Komentarz";

export default function Komentarze() {
  const [comments, setComments] = useState<Comment[]>([]);

  useEffect(() => {
    fetch("https://dummyjson.com/comments?limit=8")
      .then((res) => res.json())
      .then((data) => setComments(data.comments));
  }, []);

  return (
    <>
      {comments.map((item) => (
        <Komentarz key={item.id} comment={item} />
      ))}
    </>
  );
}
