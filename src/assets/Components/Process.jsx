import React from 'react'
import '../Style/Process.css'
import { MdOutlineCoPresent } from "react-icons/md";
import { FaCode } from "react-icons/fa6";
import { FaFigma } from "react-icons/fa";
import { IoRocketOutline } from "react-icons/io5";

const Process = () => {
  return (
    <section id='process'>
      <div className='process'>
        <div className='process-heading'>
          <h1>Work Process</h1>
          <p>
            <b>Understand Requirements:</b> Understand project goals and identify the required features.<br />

            <b>Plan & Design:</b> Plan the application structure, database, and development process.<br />

            <b>Backend Development:</b> Build REST APIs, manage databases, and implement authentication.<br />

            <b>Frontend Development:</b> Create modern, responsive, and user-friendly interfaces.<br />

            <b>Data Analysis:</b> Clean, analyze, and visualize data to find useful insights.<br />

            <b>Final Delivery:</b> Test, debug, and deliver reliable web applications and data solutions.<br />
          </p>
        </div>
        <div className='group'>
          <div className='process-container'>
            <MdOutlineCoPresent className='icon' />
            <h1>1. Research & Planning</h1>
            <p>
              Understand project requirements, identify key features, and plan the application structure and development approach.
            </p>
          </div>
          <div className='process-container'>
            <FaFigma className='icon' />
            <h1>2. Frontend Development</h1>
            <p>
              Build responsive and interactive user interfaces using React.js, JavaScript, HTML5, and CSS3.
            </p>
          </div>
          <div className='process-container'>
            <FaCode className='icon' />
            <h1>3. Backend & Database Development</h1>
            <p>
              Develop REST APIs, implement authentication, and manage application data using Node.js, Express.js, and MongoDB.
            </p>
          </div>
          <div className='process-container'>
            <IoRocketOutline className='icon' />
            <h1>4. Testing & Deployment</h1>
            <p>
              Test application functionality, debug errors, improve responsiveness, and deploy applications for real-world use.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Process
