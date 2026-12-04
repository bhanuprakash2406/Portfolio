import React from 'react'
import '../Style/About.css'
import profile from '../Image/Profile.png'
import { LuDownload } from "react-icons/lu";
import { FiGithub } from "react-icons/fi";
import { FaLinkedinIn } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import guvi from "../Image/guvii.png"
import resume from "../Image/Bhanu_Prakash_MERN_Developer_Resume.pdf"

const About = ({ active }) => {

  return (
    <section id='about'>
      <div className='about'>
        <div className='section-profile'>
          <img className="profile-photo" src={profile} alt="Bhanuprakash" />

          <ul>
            <li>
              <a href="https://github.com/bhanuprakash2406" target="_blank" rel="noopener noreferrer">
                <FiGithub />
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com/in/bhanuprakash-karuru/" target="_blank" rel="noopener noreferrer">
                <FaLinkedinIn />
              </a>
            </li>
            <li>
              <a href="https://www.guvi.in/bhanuprakash260648435" target="_blank" rel="noopener noreferrer">
                <img className="guvi-logo" src={guvi} alt="GUVI" />
              </a>
            </li>
            <li>
              <a href="https://wa.me/916301003350" target="_blank" rel="noopener noreferrer">
                <FaWhatsapp />
              </a>
            </li>
          </ul>
        </div>
        <div className='section-details'>
          <h2>
            I am a MERN Stack Developer & Data Analyst
          </h2>
          <p>
            I'm an MCA graduate currently pursuing a MERN Stack Developer internship, gaining hands-on experience in full-stack web development.          
          </p>
          <p>
            I work with MongoDB, Express.js, React.js, Node.js, and JavaScript to build web applications and REST APIs.          
          </p>
          <p>
            I also have 6 months of Data Analyst internship experience, with knowledge of Excel, MySQL, Python, Pandas, and Power BI. I enjoy learning new technologies, solving problems, and continuously improving my technical skills.
          </p>
          <p>
            I believe in learning by building real-world projects and applying my knowledge to practical challenges. My goal is to grow as a skilled software developer and contribute to building useful, reliable applications.
          </p>
          <a href='#portfolio' className={active === 'portfolio' ? 'active' : ''}>
            My Projects
          </a>
          <a href={resume} download className="btn btn-primary">
            <LuDownload /> Download CV
          </a>
        </div>
      </div>
    </section>
  )
}

export default About
