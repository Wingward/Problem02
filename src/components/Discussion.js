const Discussion = ({ discussion }) => {
    return (
        <li className="discussion-item">
            <div className="reply-count">
                Yanıt: {discussion.replies}
            </div>
            <a href="#" className="discussion-title">
                {discussion.title}
            </a>
            <div className="discussion-meta">
                {discussion.author} tarafından • {discussion.date}
            </div>
        </li>
    );
};

export default Discussion;