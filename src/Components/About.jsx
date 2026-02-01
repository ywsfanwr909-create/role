import { Link } from "react-router-dom"
import { useState,useEffect } from "react"


function About() {

const [posts, setposts] = useState([])

useEffect(() => {
    fetch("blogs.json")
    .then(ganm => ganm.json())
    .then(data=> {
        console.log(data);
        setposts(data.posts)
    })
}, [])

    return ( 
        <>
        <section className="text-center akss bg-dark ">
            <div className="text-white nasc">
                <button type="button" className="btn btn-outline-danger mb-3" disabled>من نحن ...</button>
                <h1 className="text-white">   
            مهمتنا هي <span className="text-danger mb-5">الإعلام والإلهام  </span></h1>
            <h5 className="basfd mb-5">مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية   <br /> لتطوير مهاراتكم. نحن شغوفون بمشاركة المعرفة ومساعدة المصورين على تنمية مهاراتهم من خلال <br /> محتوى عالي الجودة.</h5>
            <div className="d-flex justify-content-center">
            <div className="asnf ">
                <h4 className="text-danger"><i className="fas fa-book-open pt-4"></i></h4>
                <h3 className="text-danger">15+</h3>
                <p className="basfd">تصنيف</p>
            </div>
                <div className="asnf mx-3">
                <h4 className="text-danger"><i className="fas fa-pen-nib pt-4"></i></h4>
                <h3 className="text-danger">50+</h3>
                <p className="basfd">كاتب خبير</p>
            </div>
            <div className="asnf ">
                <h4 className="text-danger"><i className="fas fa-newspaper pt-4"></i></h4>
                <h3 className="text-danger">500+</h3>
                <p className="basfd">مقالة منشورة</p>
            </div>
            <div className="asnf mx-3">
                <h4 className="text-danger"><i className="fas fa-users pt-4"></i></h4>
                <h3 className="text-danger">+2 مليون </h3>
                <p className="basfd">قارئ شهرياً</p>
            </div>
            </div>
            </div>
        </section>
        <section className="text-center akss border-black bg-black">
            <h2 className="text-white mscs mb-4 ">قيمنا</h2>
            <p className="basfd mb-5 h5">المبادئ التي توجه كل ما نقوم بإنشائه</p>
            <div className="d-flex justify-content-center">
            <div className="asnf amn ">
                <h2 className="text-danger"><i className="fas fa-arrows-rotate  pt-4"></i></h2>
                <h4 className="text-white">دائماً محدث</h4>
                <p className="basfd">أحدث الاتجاهات وأفضل الممارسات</p>
            </div>
                <div className="asnf amn mx-3">
                <h2 className="text-danger"><i className="fas fa-handshake  pt-4"></i></h2>
                <h4 className="text-white">المجتمع</h4>
                <p className="basfd">تعلم مع آلاف المصورين </p>
            </div>
            <div className="asnf amn ">
                <h2 className="text-danger"><i className="fas fa-bolt pt-4"></i></h2>
                <h4 className="text-white">تركيز عملي</h4>
                <p className="basfd">أمثلة واقعية يمكنك تطبيقها اليوم</p>
            </div>
            <div className="asnf amn mx-3">
                <h2 className="text-danger"><i className="fas fa-bullseye pt-4"></i></h2>
                <h4 className="text-white"> الجودة أولاً </h4>
                <p className="basfd">محتوى مدروس ومكتوب بخبرة </p>
            </div>
            </div>
        </section>
            <section className="text-center  bg-info">
    <div className="text-white nasc">
        <button type="button" className="btn btn-outline-danger mb-3" disabled > من نحن ... </button>
        <h1 className="text-white">تعرف على كتابنا</h1>
        <h5 className="basfd mb-5">فريقنا من المصورين والكتاب ذوي الخبرة شغوفون بمشاركة معرفتهم مع المجتمع.</h5>


        <div className="container">
            <div className="row gy-3" >
            {posts.map(cap =>(
                <div key={cap.id} className="col-4">
        <div className="card sadasdasd  text-center" style={{ }}>
            <img className=" mandds  " src={cap.image} alt={cap.name} />
            <div className="card-body ">
            <h2 className="text-white">{cap.author.name} </h2>
            <p className="text-danger"> {cap.author.role}</p>
            <div className="msdas">
            <Link to= {cap.facebook}><i className="fa-brands fa-linkedin "></i></Link>
            <Link to={cap.github}><i className="fa-brands fa-github mx-3 "></i></Link>
            <Link to={cap.twitter}><i className="fa-brands fa-x "></i></Link>
            </div>
            </div>
        </div>
        </div>
            ))}
        </div>
        </div>
    </div>
</section>
<section className="bg-danger pt-5">
        <div className="container text-center p-5">
            <h3>
                        لديك أسئلة؟ دعنا نتحدث!
                نحب </h3>
                <p>نحب أن نسمع منك. سواء كان لديك سؤال حول محتوانا، أو تريد المساهمة، أو تريد فقط إلقاء  <br />التحية، لا تتردد في التواصل.</p>
                <div>
            <button type="button" className="btn btn-outline-light me-4 p-3">تصفح المقالات</button>
            <button type="button" className="btn btn-dark p-3">تواصل معنا<i className="fa-solid fa-envelope-open-text"></i></button>
        </div>
        </div>
</section>
        </>

    )
}
export default About