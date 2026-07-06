import foto from '../assets/images/WhatsApp Image 2026-06-03 at 09.53.39.jpeg'
import useScroll from '../components/Scroll'
import './Inicio.css'

function Inicio() {
    const [ref, visible] = useScroll();

    return (
        <section
            id='inicio'
            ref={ref}
            className={`container inicio-section ${visible ? "show" : ""}`}
        >
            <div className="row align-items-center">

                <div className="col-lg-6 text-center text-lg-start">

                    <h1 className="display-4 fw-bold text-white">
                        Olá, eu sou{" "}
                        <span className="text-danger">
                            Kaiky Hernaide dos Santos Silva
                        </span>
                    </h1>

                    <p className="lead text-white mt-3">
                        Estudante e desenvolvedor Full Stack, com experiência em Front-End e Back-End.
                        Gosto de transformar ideias em aplicações funcionais, modernas e responsivas,
                        sempre buscando evoluir tecnicamente e enfrentar novos desafios.
                    </p>

                    <a
                        href="frontend/public/curriculo-kaiky-07.pdf"
                        className="btn btn-danger btn-lg mt-3 fw-bold"
                        download
                    >
                        Baixar Currículo
                    </a>
                </div>

                <div className="col-lg-6 text-center mt-5 mt-lg-0">
                   <div className='conteiner'>
                       <img
                        src={foto}
                        alt="Kaiky"
                    />
                   </div>
                </div>

            </div>
        </section>
    )
}

export default Inicio;