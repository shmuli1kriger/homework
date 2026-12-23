import { useState } from "react";
import Post from "./Post";
import "./PostsCard.css";

export default function PostsCard({ postsArray }) {
    const [index, setIndex] = useState(0);
    const postsPerScreen = 3;

    const handlePrevButClick = () => {
        setIndex(Math.max(0, index - postsPerScreen));
    };
    const handleNextButClick = () => {
        setIndex(index + postsPerScreen);
    };

    const threePosts = postsArray.slice(index, index + postsPerScreen);
    return (
        <>
            <div className="postsDiv">
                {threePosts.map((post) => (
                    <Post key={post.id} post={post} />
                ))}
            </div>
            <div className="butDiv">
                <button className="postsPrevBut" disabled={index === 0} onClick={handlePrevButClick}>previous posts</button>
                <button className="postsNextBut" disabled={index + postsPerScreen >= postsArray.length} onClick={handleNextButClick}>next posts</button>
            </div>
        </>
    );
}
