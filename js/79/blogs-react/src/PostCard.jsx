import { useState } from "react";
import Comments from "./Comments";
import "./PostCard.css";

function Post({ post }) {
    const [comments, setComments] = useState(null); // null = hidden

    const handleCommentsButClick = async () => {
        if (comments) {
            setComments(null);
            return;
        }
        try {
            const r = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${post.id}`);
            if (!r.ok) {
                throw new Error(`${r.status} - ${r.statusText}`);
            }
            setComments(await r.json());
        } catch (e) {
            console.error(e);
        }
    };

    return (
        <div className="post">
            <h3 className="postsTitle">{post.title}</h3>
            <p className="postsBody">{post.body}</p>
            <button className="commentsBut" onClick={handleCommentsButClick}>
                {comments ? 'Hide Comments' : 'Show Comments'}
            </button>
            {comments && <Comments comments={comments} />}
        </div>
    );
}

export default function PostCard({ postsArray }) {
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
