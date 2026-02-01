import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { Outlet } from "react-router-dom"
import Post from "./Post"

function Contact() {
const [blogs, setBlogs] = useState([])
// const [search, setsearch] = useState("")


    useEffect(() => {
        fetch("/blogs.json")
        .then(res => res.json())
        .then(data => {
            console.log(data) // للتأكد
            setBlogs(data.posts)
        })
    }, [])



    return (
    <>
    <section className="text-center  p-5 bg-info ">
            <div className="text-white nasc">
                <button type="button" className="btn btn-outline-danger mb-3" disabled>مدونتنا  ...</button>
                <h1 className="text-white">   
            استكشف  <span className="text-danger mb-5">مقالاتنا   </span></h1>
            <h5 className="basfd mb-5"> اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث   </h5>
            </div>
        </section>
        <section className="bg-warning ">
            <div className="container p-5">
                <div className="row flex-row-reverse">
                    <div className="col-3">
    <label className="visually-hidden "  htmlFor="kkasdsd">Name</label>
    <input type="text" className="form-control" id="kkasdsd" placeholder="                       ابحث في المقالات"/>
    </div>
        <nav className="col-6 me-auto">
            <ul className="d-flex justify-content-between flex-row-reverse list-unstyled">
                <li><Link to={""} className="btn btn-outline-danger"> جميع المقالات</Link></li>
                <li><Link to={"إضاءة"} className="btn btn-outline-danger"> إضاءة</Link></li>
                <li><Link to={"بورتريه"} className="btn btn-outline-danger"> بورتريه</Link></li>
                <li><Link to={"مناظر طبيعية"} className="btn btn-outline-danger"> مناظر طبيعية</Link></li>
                <li><Link to={"تقنيات"} className="btn btn-outline-danger"> تقنيات</Link></li>
                <li><Link to={"معدات"} className="btn btn-outline-danger"> معدات</Link></li>
            </ul>
</nav>
<section className="bg-primary-subtle">
    <div className="container">
    <div className="row g-4 justify-content-center">

    </div>
    </div>
</section>
        <Outlet />
                </div>
            </div>
        </section>
    </>
    )
    }


<div id="carouselExampleDark" class="carousel carousel-dark slide">
        <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleDark" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
        </button>
        <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleDark" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
        </button>
</div>


    export default Contact