import './PostsHeader.css';

export default function PostsHeader({ currentUser, onBack }) {
    return (
        <section className="postsHeader">
            <button className="backBut" onClick={onBack}>back to blogs</button>
            <h2 className="postsCompName">{currentUser.company.name}</h2>
            <h3 className="postsUserName">{currentUser.name}</h3>
        </section>
    )
}
