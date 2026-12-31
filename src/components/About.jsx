import { profile } from '../data'
import aboutImg from '../assets/protfolio-about.png'

function About() {
  return (
    <section id="about" className="section section-about">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-5">
            <div className="about-visual">
              <img src={aboutImg} alt="About Kundan Chauhan" />
            </div>
          </div>
          <div className="col-lg-7">
            <h2>About Me</h2>
            <div className="section-body">
              <p>
                
                Hi, I'm a passionate Web Developer who loves turning ideas into interactive and user-friendly web experiences.

                I specialize in building responsive websites and web applications using modern technologies like HTML, CSS, JavaScript, and React.js. I also have knowledge of backend development with Node.js, Express.js, Java, and MySQL.

                I enjoy exploring new technologies, solving problems, and continuously improving my development skills. I believe in writing clean code and creating websites that are both visually appealing and functional.

                My goal is to become a skilled Full Stack Developer and build meaningful digital experiences that make a difference.
<br></br>
                **Let's build something amazing together!**
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
