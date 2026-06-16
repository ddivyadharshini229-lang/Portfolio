import "./App.css";

function App() {

  return (

    <div>


      <header>

        <h1>My Portfolio</h1>

        <nav>

          <a href="#home">Home</a>

          <a href="#about">About</a>

          <a href="#projects">Projects</a>

          <a href="#contact">Contact</a>

        </nav>

      </header>




      <section id="home" className="hero">


        <h2>Hello, I'm Divyadharshini</h2>

        <p>Web Developer</p>


        <a href="#projects">

          <button>
            View My Work
          </button>

        </a>


      </section>





      <section id="about" className="about">


        <h2>About Me</h2>


        


        <h3>Divyadharshini</h3>


        <p>

        I am Divyadharshini, a web developer who loves creating simple and beautiful websites.
        I am interested in learning new technologies and building creative projects.

        </p>



        <h3>Technical Skills</h3>


        <ul>

          <li>HTML/CSS</li>

          <li>React</li>

          <li>MySQL</li>

          <li>Git</li>

          <li>Problem Solving</li>


        </ul>




        <a href="resume.pdf" target="_blank">

          <button>
            Resume
          </button>

        </a>



        <a href="https://linkedin.com" target="_blank">

          <button>
            LinkedIn
          </button>

        </a>



      </section>







      <section id="projects" className="projects">


        <h2>My Projects</h2>


        <div className="project-box">

          Project 1

        </div>


        <div className="project-box">

          Project 2

        </div>


        <div className="project-box">

          Project 3

        </div>


      </section>







      <section id="contact" className="contact">


        <h2>Contact Me</h2>


        <form>


          <label>Name:</label>

          <input type="text"/>



          <label>Email ID:</label>

          <input type="email"/>



          <label>Your Message:</label>

          <textarea></textarea>



          <button>
            Send
          </button>


        </form>



      </section>





      <footer>

        <p>
        © 2025 Divyadharshini | All Rights Reserved
        </p>

      </footer>




    </div>

  )

}


export default App;