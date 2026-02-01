import { Link, NavLink } from "react-router-dom"

function Navbar() {
return (
    <>
        <nav className="navbar fixed-top navbar-expand-lg bg-body-tertiary">
    <div className="container-fluid">
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
        <button className="btn btn-danger ms-5 me-2">ابدأ القراءة</button>
        <button className="btn btn-outline-danger"><i className="fas fa-search"></i></button>
        <ul className="navbar-nav m-auto mb-2 mb-lg-0">
            <li className="nav-item">
                <NavLink className="nav-link" to="/من نحن"> من نحن</NavLink>
                </li>
            <li className="nav-item">
                <NavLink className="nav-link" to="/المدونة">المدونة</NavLink>
                </li>
            <li className="nav-item">
                <NavLink className="nav-link active" aria-current="page" to="/">الرئيسية</NavLink>
                </li>
        <Link className="navbar-brand" to="">Navbar</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
        <span className="navbar-toggler-icon"></span>
        </button>
        </ul>
        </div>
    </div>
</nav>
    </>
)
}

export default Navbar