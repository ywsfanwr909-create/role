

    export default function Footer() {
    return (
        <footer className="bg-dark text-white w-100 py-5">
        <div className="container">
            <div className="row">
            {/* عمود Products */}
            <div className="col-md-3 mb-3">
                <h6>ابقى على اطلاع </h6>
                <p className="bans">اشترك للحصول على أحدث المقالات والتحديثات.</p>
            </div>

            {/* عمود Support */}
            <div className="col-md-2 mb-3">
                <h6>التصنيفات</h6>
                <ul className="bans list-unstyled">
                <li> إضاءة</li>
                <li>بورتريه</li>
                <li>مناظر طبيعية</li>
                <li>تقنيات</li>
                </ul>
            </div>
            {/* عمود Company */}
            <div className="col-md-2 mb-3">
                <h6>استكشف</h6>
                <ul className="bans list-unstyled">
                <li>الرئيسية</li>
                <li>المدونة</li>
                <li>من نحن</li>
                </ul>
            </div>
             {/* عمود اللوجو والوصف */}
            <div className="col-md-5 mb-3">
                <div className="d-flex align-items-center justify-content-center mb-2  ">
                <span className="h5 mb-0">عدسة</span>
                <div className="masn text-center ms-2  pt-2">ع</div>
                </div>
                <p>
            مدونة متخصصة في فن التصوير الفوتوغرافي، <br /> نشارك معكم أسرار المحترفين ونصائح عملية <br />  لتطوير مهاراتكم.
                </p>
                <div className="d-flex justify-content-center   gap-2">
                <img className="sap  p-1" src="./src/images/icons/facebook-f-brands-solid-full.png" alt="fb" style={{ width: "35px" }} />
                <img className="sap  p-1" src="./src/images/icons/twitter-brands-solid-full.png" alt="tw" style={{ width: "35px" }} />
                <img className="sap  p-1" src="./src/images/icons/instagram-brands-solid-full.png" alt="ig" style={{ width: "35px" }} />
                <img className="sap  p-1" src="./src/images/icons/youtube-brands-solid-full.png" alt="yt" style={{ width: "36px" }} />
                </div>
            </div>

            </div>

            <hr className="bg-white" />
            <div className="d-flex justify-content-between align-items-center flex-wrap">
            <div className="d-flex gap-2 mt-2 mt-md-0">
                <p><span className="moka">سياسة الخصوصية</span><span className="pe-4 moka">شروط الخدمة</span></p>
            </div>
            <p className="mb-0">© 2026 عدسة. صنع بكل  <i className="fas fa-heart "></i> جميع الحقوق محفوظة. </p>
            </div>

        </div>
        </footer>
    )
    }