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
            Hi, I'm Bhanuprakash. I am a MERN Stack Developer and Data Analyst with a Master of Computer Applications (MCA) degree. I enjoy building web applications and working with data to solve real-world problems.
          </p>
          <p>
            As a MERN Stack Developer, I work with MongoDB, Express.js, React.js, and Node.js. I have experience building full-stack applications, creating REST APIs, implementing authentication, managing databases, and developing responsive user interfaces.
          </p>
          <p>
            As a Data Analyst, I work with Excel, MySQL, Python, Pandas, and Power BI. I have experience cleaning data, analyzing trends, and creating interactive dashboards to present useful insights.
          </p>
          <p>
            I enjoy learning new technologies, improving my development skills, and building practical projects. My goal is to grow as a developer and create useful solutions through technology and data.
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
