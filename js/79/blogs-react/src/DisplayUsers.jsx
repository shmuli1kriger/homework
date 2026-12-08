import { useState } from "react";
import PostsCard from "./PostsCard";
import UserCard from "./UserCard";
import PostsHeader from "./PostsHeader";
import "./DisplayUsers.css";

export default function DisplayUsers({ users = [] }) {
  const [postsArray, setPostsArray] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  const handleCardClick = async user => {
    let posts;
    try {
      const r = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${user.id}`);
      if (!r.ok) {
        throw new Error(`${r.status} - ${r.statusText}`);
      }
      posts = await r.json();
    } catch(e) {
      console.error(e);
      return;
    }
    setPostsArray(posts);
    setCurrentUser(user);
  };

  const backToBlogs = () => {
    setCurrentUser(null);
    setPostsArray([]);
  };

  const returnJsx = 
    currentUser 
    ? <div>
        <PostsHeader currentUser={currentUser} onBack={backToBlogs} />
        <PostsCard key={currentUser.id} postsArray={postsArray} />
      </div>
    : <div className="usersGrid">
      {users.map(user => (
        <UserCard key={user.id} user={user} onClick={() => handleCardClick(user)} />
      ))}
    </div>;
  
  return returnJsx;
}
