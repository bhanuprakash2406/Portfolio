import React from 'react'
import '../Style/Services.css'

const Services = () => {
  return (
    <section id='services'>
      <div className='services'>
        <div className='services-heading'>
          <h2>What I do?</h2>
          <p>
            I work as a MERN Stack Developer and Data Analyst, building web applications and analyzing data to find useful insights.
            I develop responsive websites, create backend APIs, manage databases, and build interactive Power BI dashboards.
            I work with MongoDB, Express.js, React.js, Node.js, Python, MySQL, Excel, and Power BI. I enjoy solving real-world problems through web development and data analysis.
          </p>
          <a href="mailto:bhanuprakash2606@gmail.com">Say Hello</a>
        </div>
        <div className='services-items'>
          <div className='services-item'>
            <h3>Data Analysis & Insights</h3>
            <p>
              Analyzing data using Python, SQL, Excel, and Pandas. Cleaning data, finding trends, and generating useful insights.
            </p>
          </div>
          <div className='services-item'>
            <h3>Interactive Dashboards</h3>
            <p>
              Creating Power BI dashboards using DAX and Power Query to track KPIs and understand business performance.
            </p>
          </div>
          <div className='services-item'>
            <h3>MERN Stack Development</h3>
            <p>
              Building responsive and user-friendly web applications using MongoDB, Express.js, React.js, and Node.js.
            </p>
          </div>
          <div className='services-item'>
            <h3>Performance & Optimization</h3>
            <p>
              Improving application performance, fixing errors, and building reliable solutions with a better user experience.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services