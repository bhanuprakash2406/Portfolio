import React from 'react'
import '../Style/Portfolio.css'
import Task from '../Image/TaskManager.png'
import Blog from '../Image/BlogHub.png'
import ecommerce from '../Image/E-commerce.png'
import Ecommerce from '../Image/Ecommerce.pdf'

const Portfolio = () => {
  return (
    <section id='portfolio'>
      <div className='portfolio'>
        <div className='portfolio-heading'>
          <h1>My Portfolio</h1>
          <p>Here's a selection of my recent work, showcasing my skills in creating user-centric and visually appealing interfaces.</p>
        </div>
        <div className='portfolio-items'>
          <div className='portfolio-item'>  
            <img src={Task} alt='Project 1' />
            <span className='project-category'>Web Development</span>
            <h3>Task Manager</h3>
            <p>
              Task Manager is a modern task management web application designed to help users create, assign, organize, and track tasks efficiently. The platform features user authentication, task management, role-based access, and responsive dashboards for a smooth and productive experience.            
            </p>
            <a href='https://app.taskmanager.qd.je/' className='project-link'>View Project</a>
          </div>
          <div className='portfolio-item'>  
            <img src={Blog} alt='Project 2' />
            <span className='project-category'>Web Development</span>
            <h3>Blog Hub</h3>
            <p>
              BlogHub is a modern blogging web application designed to help users create, publish, organize, and manage blog posts efficiently. The platform features user authentication, blog management, role-based access, and responsive dashboards for a smooth and engaging experience.            </p>
            <a href='https://app.bloghub.qd.je/' className='project-link'>View Project</a>
          </div>
          <div className='portfolio-item'>  
            <img src={ecommerce} alt='Project 3' />
            <span className='project-category'>Data Analysis</span>
            <h3>E-commerce Sales Analysis</h3>
            <p>
              E-commerce Sales Analysis is a modern data analytics project designed to help users analyze, organize, visualize, and interpret sales data efficiently. The project features data cleaning, SQL analysis, Python processing, and interactive dashboards for clear and informed business decisions.            </p>
            <a href={Ecommerce} className='project-link' target='_blank' rel='noopener noreferrer'>View Project</a>
          </div>
          </div>
      </div>
    </section>
  )
}

export default Portfolio
