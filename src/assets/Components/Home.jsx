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
            I'm a MERN Stack Developer with an MCA degree, passionate about building responsive and user-friendly web applications. I enjoy turning ideas into practical solutions using modern web technologies.
            <br/>
          </p>
          <p>  
            Currently, I'm enhancing my full-stack development skills through hands-on internship experience. I love exploring new tools, writing clean code, and creating meaningful digital experiences.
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
