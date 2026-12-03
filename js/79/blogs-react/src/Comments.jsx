import './Comments.css';

export default function Comments({ comments }) {
    return (
        <>
            {comments.map((comment) => (
                <div className="commentDiv" key={comment.id}>
                    <h4 className="commentName">{comment.name}</h4>
                    <h6 className="commentEmail">{comment.email}</h6>
                    <p className="commentBody">{comment.body}</p>
                </div>
            ))}
        </>
    );
}
