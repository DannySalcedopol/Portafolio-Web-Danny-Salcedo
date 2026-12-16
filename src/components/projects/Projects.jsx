
import "./Projects.css"
import web4 from "../../assets/web4.png"
import web5 from "../../assets/web5.png"
import web6 from "../../assets/web6.png"

const Projects = () => {
  return (
    <section className="projects" id="project">
        <h2 className="projects__title">Proyectos</h2>
        <div className="projects__content">
            <div className="projects__target">
            <img src={web4} alt="electrostation" />
            <h1 className="project__title">Electrostation</h1>
            <p className="project__paragraph">Proyecto Electrostation</p>
            <div className="project__buttons">
                <a href="#" className="btn btn__light">Repositorio</a>
                <a href="#" className="btn btn__light">demo</a>
            </div>
            </div>
            <div className="projects__target">
                <img src={web5} alt="electrostation" />
                <h1 className="project__title">Electrostation</h1>
                <p className="project__paragraph">Proyecto Electrostation</p>
                <div className="project__buttons">
                <a href="#" className="btn btn__light">Repositorio</a>
                <a href="#" className="btn btn__light">demo</a>
            </div>
            </div>
            <div className="projects__target">
              <img src={web6} alt="electrostation" />
              <h1 className="project__title">Electrostation</h1>
              <p className="project__paragraph">Proyecto Electrostation</p>
              <div className="project__buttons">
                <a href="#" className="btn btn__light">Repositorio</a>
                <a href="#" className="btn btn__light">demo</a>
            </div>
            </div>
        </div>
    </section>
  )
}

export default Projects
