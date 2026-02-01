import { useEffect, useState } from "react";

function All() {
    const [posts, setPosts] = useState([]);
    const [page, setPage] = useState(0);

    const man = 6;

    useEffect(() => {
        fetch("/blogs.json")
        .then((res) => res.json())
        .then((data) => {
            setPosts(data.posts);
        });
    }, []);

    const totalPages = Math.ceil(posts.length / man);
    const start = page * man;
    const end = start + man;

    return (
        <>
        <section className="bg-primary-subtle py-5">
            <div className="container">

            {/* الكروت */}
            <div className="row g-4 justify-content-center">
                {posts.slice(start, end).map((post) => (
                <div key={post.id} className="col-md-4">
                    <div className="card h-100">
                    <img src={post.image} className="card-img-top" alt={post.title}/>
                    <div className="card-body text-end">
                        <span className="pe-3">{post.readTime} <i className="fas fa-clock"></i></span><span>{post.date}</span>
                        <h4 className="mt-3">{post.title}</h4>
                        <small className="text-body-secondary">{post.excerpt}</small>
                    </div>

                    <div className="card-footer d-flex align-items-center gap-2">
                        {post.author && (
                        <>
                            <img src={post.author.avatar} alt={post.author.name} style={{width: "40px", height: "40px", borderRadius: "50%",}}/>
                            <div>
                            <h6 className="mb-0">{post.author.name}</h6>
                            <small>{post.author.role}</small>
                            </div>
                        </>
                        )}

                        <button className="btn btn-outline-danger ms-auto"> <i className="fas fa-arrow-left"></i></button>
                    </div>
                    </div>
                </div>
                ))}
            </div>

            {/* Pagination */}
            <div className="d-flex justify-content-center align-items-center gap-2 mt-5">

                {/* سهم يمين */}
                <button className="btn btn-outline-secondary" disabled={page === 0} onClick={() => setPage(page - 1)} > <i className="fas fa-arrow-left"></i> </button>

                {/* أرقام الصفحات */}
                {Array.from({ length: totalPages }).map((_, index) => (
                <button key={index} onClick={() => setPage(index)} className={`btn ${ page === index ? "btn-warning" : "btn-outline-secondary" }`}>
                    {index + 1}
                </button>
                ))}

                {/* سهم شمال */}
                <button className="btn btn-outline-secondary" disabled={page === totalPages - 1} onClick={() => setPage(page + 1)} > <i className="fas fa-arrow-right"></i> </button>
            </div>
            </div>
        </section>
        </>
    );
}

export default All;