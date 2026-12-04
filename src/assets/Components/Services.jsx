import React from 'react'
import '../Style/Services.css'

const Services = () => {
  return (
    <section id='services'>
      <div className='services'>
        <div className='services-heading'>
          <h2>What I do?</h2>
          <p>
            I focus on MERN Stack Development, building responsive and user-friendly web applications. 
            I work with React.js, Node.js, Express.js, and MongoDB to develop frontend interfaces, backend APIs, and database-driven applications. 
            I also have experience with Python, MySQL, Excel, and Power BI through data analytics training and internship experience. 
            I enjoy solving problems, learning new technologies, and creating practical solutions.
          </p>
          <a href="mailto:bhanuprakash2606@gmail.com">Say Hello</a>
        </div>
        <div className='services-items'>
          <div className='services-item'>
            <h3>MERN Stack Development</h3>
            <p>
              Building responsive web applications using MongoDB, Express.js, React.js, and Node.js.
            </p>
          </div>
          <div className='services-item'>
            <h3>Frontend Development</h3>
            <p>
              Creating interactive and user-friendly interfaces using React.js, JavaScript, HTML5, and CSS3.
            </p>
          </div>
          <div className='services-item'>
            <h3>Backend Development</h3>
            <p>
              Developing REST APIs, implementing authentication, and managing databases.
            </p>
          </div>
          <div className='services-item'>
            <h3>Data Analysis</h3>
            <p>
              Working with Python, Pandas, MySQL, Excel, and Power BI to clean and analyze data.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services
