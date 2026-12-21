import { useState } from "react";
import Comments from "./Comments";

export default function Post({ post }) {
    const [comments, setComments] = useState(null); 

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