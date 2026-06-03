import './Stack.css'
import useScroll from '../components/Scroll'

function Stacks() {

    const [ref, visible] = useScroll();

    const skills = [
        { name: "HTML", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
        { name: "CSS", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
        { name: "JavaScript", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
        { name: "React", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
        { name: "Node.js", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
        { name: "Bootstrap", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" },
        { name: "MongoDB", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
        { name: "Figma", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
        { name: "Git", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" }
    ];
    return (
        <>
             <section
             id='habilidades'
            ref={ref}
            className={`container stack-section ${visible ? "show" : ""}`}
        >
            <h2 className="text-center mb-4 text-white fw-bold">
                Habilidades
            </h2>

            <div className="row g-3 justify-content-center">
                {skills.map((skill, index) => (
                    <div
                        key={index}
                        className="col-6 col-sm-4 col-md-3 col-lg-2"
                    >
                        <div
                            className="skill-card text-center"
                            style={{
                                transitionDelay: `${index * 100}ms`
                            }}
                        >
                            <h6 className="skill-name">
                                {skill.name}
                            </h6>

                            <div className="skill-box">
                                <img
                                    src={skill.img}
                                    alt={skill.name}
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
        </>
    )
}

export default Stacks