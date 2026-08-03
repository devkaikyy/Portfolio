import img1 from '../assets/images/Captura de tela 2026-08-03 134410.png'
import img2 from '../assets/images/Captura de tela 2026-06-01 202541.png'
import img3 from '../assets/images/Captura de tela 2026-06-01 203119.png'
import img4 from '../assets/images/Captura de tela 2026-07-06 090947.png'
import { FiExternalLink } from "react-icons/fi";
import useScroll from '../components/Scroll'
import './Projeto.css'

function Projetos() {

    const [ref, visible] = useScroll();

    const projects = [
        {
            title: "Sistema de Oficina",
            description: "Desenvolvi um sistema de gerenciamento para oficina utilizando JavaScript, Node.js e Express no back-end, combanco de dados MySQL utilizando SQL puro e relacionamentos entre tabelas. O projeto conta com hospedagemdo banco de dados utilizando FreeSQLDatabase e integração das informações para gerenciamento dos dadosda aplicação. No front-end, utilizei HTML, JavaScript, React e Tailwind CSS para criação de uma interfacemoderna e responsiva. Também desenvolvi um dashboard com indicadores de desempenho, exibindoinformações como total de clientes, veículos cadastrados, ordens de serviço concluídas e faturamento da oficina",
            img: img1,
            link: "https://projeto-oficina-ivory.vercel.app/"
        },
        {
            title: "cadastro-validação",
            description: "Sistema de cadastro criado com HTML, CSS e JavaScript, com validação de campos em tempo real. O projeto garante que os dados inseridos estejam corretos antes do envio, melhorando a usabilidade e prevenindo erros no preenchimento de formulários.",
            img: img2,
            link: "https://devkaikyy.github.io/Cadastro-com-valida-o/"
        },
        {
            title: "gerenciador de tarefas",
            description: "Aplicação completa de gerenciamento de tarefas desenvolvida com React e Bootstrap no front-end e Node.js com Express no back-end. Utiliza MongoDB com Mongoose para armazenamento de dados, CRUD de tarefas e organização eficiente. O sistema foi hospedado no Vercel (front-end) e Render (back-end), garantindo acesso online e desempenho estável.",
            img: img3,
            link: "https://crud-tarefas-wd8u.vercel.app/"
        },
         {
            title: "mini e-commerce",
            description: "Mini e-commerce Full Stack desenvolvido com React, Vite, HTML, CSS, JavaScript e Bootstrap no frontend. O backend foi criado com Node.js, Express e MongoDB Atlas, utilizando Mongoose para o gerenciamento do banco de dados. A aplicação conta com uma API REST para comunicação entre o frontend e o backend, além de funcionalidades de cadastro de usuários, login, autenticação com JWT, criptografia de senhas com bcrypt e cadastro de produtos, garantindo uma estrutura completa para gerenciamento e acesso seguro aos dados.",
            img: img4,
            link: "https://miniecommerce-mu.vercel.app/"
        },
        
    ];

    return (
        <section
            id='projetos'
            ref={ref}
            className={`projects-section py-5 ${visible ? "show" : ""}`}
        >
            <div className="container">

                <h2 className="text-center text-white mb-4 fw-bold">
                    Projetos
                </h2>

                <div className="row g-3 justify-content-center">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="col-12 col-sm-6 col-md-4"
                        >
                            <div
                                className="card project-card bg-black text-white border-white"
                                style={{
                                    transitionDelay: `${index * 150}ms`
                                }}
                            >

                                <img
                                    src={project.img}
                                    className="card-img-top project-img"
                                    alt={project.title}
                                />

                                <div className="card-body p-2 d-flex flex-column">
                                    <h6 className="fw-bold">
                                        {project.title}
                                    </h6>

                                    <p className="small text-white mb-2">
                                        {project.description}
                                    </p>

                                    <a
                                        href={project.link}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="btn btn-sm btn-danger mt-auto fw-bold"
                                    >
                                        Ver projeto <FiExternalLink />
                                    </a>
                                </div>

                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    )
}

export default Projetos;