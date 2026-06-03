function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-black fixed-top border-bottom border-white">
            <div className="container-fluid">

                <a className="navbar-brand text-danger fw-bold" href="#inicio">
                    Devkaikyy
                </a>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                    aria-controls="navbarNav"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto">

                        <li className="nav-item">
                            <a className="nav-link text-white" href="#inicio">
                                Início
                            </a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link text-white" href="#habilidades">
                                Habilidades
                            </a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link text-white" href="#projetos">
                                Projetos
                            </a>
                        </li>

                        <li className="nav-item">
                            <a className=" text-white btn btn-danger" href="#contatos">
                                Contato
                            </a>
                        </li>

                    </ul>
                </div>

            </div>
        </nav>
    )
}

export default Navbar;