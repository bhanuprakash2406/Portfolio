import React from 'react'
import '../Style/Home.css'
import profile from '../Image/Profile.png'

const Home = () => {
  return (
    <section id='home'>
      <div className='home'>
        <div className="home-container">
          <h1>Hello, I'm Bhanuprakash</h1>
          <p>
            I am a MERN Stack Developer and Data Analyst with a Master of Computer Applications (MCA) degree. I enjoy developing responsive web applications using MongoDB, Express.js, React.js, and Node.js.
            <br/>
          </p>
          <p>  
            I also have skills in data analysis using Excel, MySQL, Python, and Power BI. I am passionate about learning new technologies, solving real-world problems, building useful applications, and improving my skills through practical projects.
          </p>
          <a href="mailto:bhanuprakash2606@gmail.com">Say Hello</a>
        </div>
        <div className="home-image">
          <img src={profile} alt="Home" />
        </div>
      </div>
    </section>
  )
}

export default Home