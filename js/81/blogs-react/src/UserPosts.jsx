import { useState, useEffect } from "react";
import { useParams, useNavigate, Navigate } from "react-router";
import PostsCard from "./PostsCard";
import PostsHeader from "./PostsHeader";

export default function UserPosts({ users = [] }) {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [postsArray, setPostsArray] = useState([]);

  useEffect(() => {
    let ignore = false;
    (async () => {
      try {
        const r = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
        if (!r.ok) {
          throw new Error(`${r.status} - ${r.statusText}`);
        }
        const posts = await r.json();
        if (!ignore) {
          setPostsArray(posts);
        }
      } catch (e) {
        console.error(e);
      }
    })();
    return () => { ignore = true; };
  }, [userId]);

  if (users.length === 0) {
    return null; 
  }

  const user = users.find(u => String(u.id) === userId);
  if (!user) {
    return <Navigate to="/" replace />;
  }

  return (
    <div>
      <PostsHeader currentUser={user} onBack={() => navigate("/")} />
      <PostsCard key={user.id} postsArray={postsArray} />
    </div>
  );
}
