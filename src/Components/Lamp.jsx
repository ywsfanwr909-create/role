import { useState,useEffect } from "react"
import Post from "./Post";


export default function Lamp() {


const [posts, setposts] = useState([])

useEffect(() => {
    fetch("/blogs.json")
    .then(ganm => ganm.json())
    .then(data=> {
        console.log(data);
        setposts(data.posts)
    })
}, [])

    return (
        <>
            <section className="bg-primary-subtle">
    <div className="container">
    <div className="row g-4 justify-content-center">
    {posts.length > 0 && (
    posts.filter(Post=> Post.category=== "إضاءة").map(post => (
        <div key={post.id} className="col-md-4">
        <div className="card h-100">
            <img src={post.image} className="card-img-top" alt={post.title} />

            <div className="card-body text-end">
    <span className="pe-3">
        {post.readTime} <i className="fas fa-clock"></i>
        </span>
            <span>{post.date}</span>

            <h4 className="mt-3">{post.title}</h4>
            <small className="text-body-secondary">{post.excerpt}</small>
            </div>

            <div className="card-footer d-flex align-items-center gap-2">
            {post.author && (
                <>
                <img
                    src={post.author.avatar}
                    className="laskd"
                    alt={post.author.name}
                />
                <div>
                    <h6 className="mb-0">{post.author.name}</h6>
                    <small>{post.author.role}</small>
                </div>
                </>
            )}
            </div>
        </div>
        </div>
    ))
)}    
    
    </div>
    </div>
</section>
        </>
    )
}
