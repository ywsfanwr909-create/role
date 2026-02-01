import { useEffect,useState } from "react";
import { Link } from "react-router-dom";




function Home() {


    const [posts, setposts] = useState([]);
    useEffect(() => {
        fetch("/blogs.json")
        .then(res =>res.json())
        .then(data => setposts(data.posts)
        )
    }, [])
    
return (
    <>
        <section   className="text-center akss bg-dark ">
            <div className="text-white nasc">
                <button type="button" className="btn btn-outline-danger mb-3" disabled> مرحباً بك في عدسة ...</button>
                <h1 className="text-white fs-1">   اكتشف <span className="text-danger mb-5">  فن <br /></span>
        التصوير الفوتوغرافي 
                </h1>
            <h5 className="basfd mb-5">انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.</h5>
            <div className="pb-5">
            <button type="button" className="btn btn-outline-light me-4 p-3">اعرف المزيد  <i className="fa-solid fa-ban"></i></button>
            <button type="button" className="btn btn-danger p-3"><i className="fas fa-arrow-left pe-3"></i>استكشف المقالات</button>
        </div>
            <div className="d-flex justify-content-center">
            <div className="asnf ">
                <h4 className="text-danger"><i className="fas fa-pen-nib  pt-4"></i></h4>
                <h3 className="text-danger">6</h3>
                <p className="basfd">كاتب</p>
            </div>
                <div className="asnf mx-3">
                <h4 className="text-danger"><i className="fas fa-folder-open pt-4"></i></h4>
                <h3 className="text-danger">4</h3>
                <p className="basfd">تصنيفات </p>
            </div>
            <div className="asnf ">
                <h4 className="text-danger"><i className="fas fa-users  pt-4"></i></h4>
                <h3 className="text-danger">+10ألف</h3>
                <p className="basfd">قارئ </p>
            </div>
            <div className="asnf mx-3">
                <h4 className="text-danger"><i className="fas fa-newspaper  pt-4"></i></h4>
                <h3 className="text-danger"> 50+ </h3>
                <p className="basfd">مقالة </p>
            </div>
            </div>
            </div>
        </section>
        <section className="bg-info ">
            <div className="container p-3  text-end">
                <button type="button" className="btn btn-outline-danger mb-3" disabled> 
مميز  ...</button>
<h1 className="text-white  fs-1">مقالات مختارة</h1>
<p className="basfd">محتوى منتقى لبدء رحلة تعلمك</p>
            </div>
            <div className="text-start pb-5 ps-5 ms-5">
                <button className="btn btn-danger"><i className="fas fa-arrow-left pe-3"></i>عرض الكل</button>
            </div>
<div className="massdasd">
    {posts.slice(0,3).map(post =>(
        
<div key={post.id} className="card polas mb-3">
    <div className="row g-0 align-items-center flex-row-reverse">
        {/* الصورة الكبيرة */}
        <div className="col-md-5">
        <img src={post.image} className="asnd" alt={post.title}/>
            </div>
        {/* الكلام كله */}
        <div className="col-md-7">
        <div className="card-body">
            <span className="ms-2">{post.readTime}<i className="fas fa-clock"></i></span>
            <button type="button" className="btn btn-outline-danger mb-2 ms-3" disabled>{post.tags[0]}</button>
            <p className=" mans h2 mt-3"> {post.title}</p>
            <p className="h5 text-secondary">    {post.excerpt}</p>
            <div className="d-flex align-items-center gap-3 mt-4">
            <img src={post.author.avatar} className="laskd" alt=""/>
            <div>
                <h5 className="text-white">{post.author.name}</h5>
                <small>{post.date}  </small>
            </div>
            <Link to={`/post/${post.slug}`} className="btn btn-dark ms-auto mt-5"><i className="fas fa-arrow-left"></i> اقرأ المقال </Link>
            </div>
        </div>
        </div>
    </div>
    </div>
    ))}
</div>
        </section> 
        <section className="text-center akss maaks  bg-info ">
    <div className="text-white nasc">
    <button type="button" className="btn btn-outline-danger mb-3" disabled> التصنيفات</button>

    <h1 className="text-white fs-1">استكشف حسب الموضوع</h1>
    <h5 className="basfd mb-5">اعثر على محتوى مصمم حسب اهتماماتك</h5>
    <div className="container">    
        <div className="row justify-content-center g-4">

        <div className="col-lg-3">
        <div className="asnf btn btn-dark text-end w-100">
            <button className="btn btn-outline-danger mt-3 me-3 masas"><i className="fas fa-sliders"></i></button>
            <h3 className="text-white py-2 me-3">تقنيات</h3>
            <p className="basfd me-3">مقالة 5</p>
        </div>
        </div>
        <div className="col-lg-3">
            <div className="asnf btn btn-dark text-end w-100">
                <button className="btn btn-outline-danger mt-3 me-3 masas"><i className="fas fa-mountain-sun"></i></button>
            <h3 className="text-white py-2 me-3">مناظر طبيعية</h3>
            <p className="basfd me-3">مقالة 2</p>
        </div>
        </div>

        <div className="col-lg-3">
            <div className="asnf btn btn-dark text-end w-100">
            <button className="btn btn-outline-danger mt-3 me-3 masas"><i className="fas fa-user"></i></button>
            <h3 className="text-white py-2 me-3">بورتريه</h3>
            <p className="basfd me-3">مقالة 3</p>
            </div>
        </div>

        <div className="col-lg-3">
            <div className="asnf btn btn-dark text-end w-100">
            <button className="btn btn-outline-danger mt-3 me-3 masas"><i className="fas fa-sun"></i></button>
            <h3 className="text-white py-2 me-3">إضاءة</h3>
            <p className="basfd me-3">مقالة 3</p>
            </div>
        </div>

        <div className="col-lg-3 ms-auto  ">
            <div className="asnf btn btn-dark text-end w-100">
            <button className="btn btn-outline-danger mt-3 me-3 masas"><i className="fas fa-camera"></i></button>
            <h3 className="text-white py-2 me-3">معدات</h3>
            <p className="basfd me-3 ">مقالة 5</p>
            </div>
        </div>

    </div>
    </div>
        </div>
</section>
    <section className="bg-primary-subtle">
    <div className="container p-4 text-end">
    <button type="button"className="btn btn-outline-danger mb-3"disable> الأحدث ...</button>
    <h1 className="text-white fs-1">أحدث المقالات</h1>
    <p className="basfd">محتوى جديد طازج من المطبعة</p>
</div>

<div className="text-start pb-4 ps-5">
    <button className="btn btn-danger"><i className="fas fa-arrow-left pe-3"></i> عرض جميع المقالات</button>
</div>

    <div className="container">
    <div className="row g-4 justify-content-center">
        {posts.slice(3, 6).map((post) => (
        <div key={post.id} className="col-md-4">
        <div className="card h-100">
            <img src={post.image} className="card-img-top" alt={post.title}
            />
            <div className="card-body text-end"> 
                <span className="pe-3">   {post.readTime} <i className="fas fa-clock"></i> </span><span>{post.date}</span>
            <h4 className="mt-3">{post.title}</h4>
                <small className="text-body-secondary">{post.excerpt}</small>
            </div>
            <div className="card-footer d-flex align-items-center gap-2">
            {post.author && (
                <><img src={post.author.avatar} className="laskd" alt={post.author.name}/>
                    <div>
                    <h6 className="mb-0">{post.author.name}</h6>
                    <small>{post.author.role}</small>
                    </div>
                </>
                )}
                <button className="btn btn-outline-danger ms-auto"><i className="fas fa-arrow-left"></i></button>
            </div>
        </div>
        </div>
    ))}
    </div>
    </div>
</section>
    <section className="msaasaaaa ">
        <div className="container  text-center ">
            <div className="card bg-info-subtle w-50   mb-3 ">
<div className="card-body ">
    <button className="btn btn-warning mb-2"><i className="fas text-white fa-comment"></i></button>
    <h5 className="text-white h2"> اشترك في  <span className="text-warning">نشرتنا الإخباري</span></h5>
    <p className="text-dark">احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني</p>
    <div className="d-flex justify-content-around align-items-center">
    <a href="#" className="btn btn-primary col-3 ">اشترك الآن</a>
        <div className="col-6">
    <label className="visually-hidden" for="specificSizeInputName">Name</label>
    <input type="text" className="form-control" id="specificSizeInputName" placeholder="                     أدخل بريدك الإلكتروني"/>
    </div>
    </div>
    <p className="text-dark mt-4"> <span  className="pe-4">انضم لـ<span className="text-white"> +10,000</span> مصور</span> <span  className="pe-4">بدون إزعاج</span><span className="pe-4">إلغاء الاشتراك في أي وقت </span></p>
    </div>
</div>
        </div>
    </section>
    </>
)
}

    

export default Home