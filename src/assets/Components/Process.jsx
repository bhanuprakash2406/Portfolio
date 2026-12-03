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
            <h1>1. Research & Requirements</h1>
            <p>
              Understand project goals, user requirements, and business needs. Choose suitable technologies and plan the development approach.
            </p>
          </div>
          <div className='process-container'>
            <FaFigma className='icon' />
            <h1>2. Data Analysis & Planning</h1>
            <p>
              Collect, clean, and analyze data using Excel, MySQL, and Python to identify trends and useful insights.
            </p>
          </div>
          <div className='process-container'>
            <FaCode className='icon' />
            <h1>3. Development & Visualization</h1>
            <p>
              Develop responsive web applications using the MERN stack and create interactive dashboards using Power BI.
            </p>
          </div>
          <div className='process-container'>
            <IoRocketOutline className='icon' />
            <h1>4. Testing & Deployment</h1>
            <p>
              Test applications, fix errors, check responsiveness, and deploy projects for real-world use.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Process