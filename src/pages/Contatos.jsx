import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import useScroll from '../components/Scroll';
import './Contato.css';

function Contatos() {

    const [ref, visible] = useScroll();

    return (
        <footer
            id="contatos"
            ref={ref}
            className={`contato-section ${visible ? "show" : ""}`}
        >

            <div className="container">

                <h2 className="contato-titulo">
                    Contato
                </h2>

                <p className="contato-texto">
                    Gostou do meu trabalho? Entre em contato comigo através das
                    redes sociais. Estou disponível para novos projetos,
                    oportunidades e colaborações.
                </p>

                <div className="redes-sociais">

                    <a
                        href="https://github.com/devkaikyy"
                        target="_blank"
                        rel="noreferrer"
                        className="social-icon"
                    >
                        <FaGithub />
                    </a>

                    <a
                        href="https://www.linkedin.com/in/kaiky-hernaide-85761b398/"
                        target="_blank"
                        rel="noreferrer"
                        className="social-icon"
                    >
                        <FaLinkedin />
                    </a>

                    <a
                        href="https://wa.me/558688443978"
                        target="_blank"
                        rel="noreferrer"
                        className="social-icon"
                    >
                        <FaWhatsapp />
                    </a>

                </div>

                <div className="linha"></div>

                <p className="copyright">
                    © 2026 Kaiky Hernaide dos Santos Silva • Desenvolvedor Full Stack
                </p>

            </div>

        </footer>
    );
}

export default Contatos;