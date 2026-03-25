import React from 'react'
import '../styles/Hero.css'

const heroImages = [
  'https://www.themealdb.com/images/media/meals/ustsqw1468250014.jpg',
  'https://www.themealdb.com/images/media/meals/58oia61564916529.jpg',
  'https://www.themealdb.com/images/media/meals/wxywrq1468235067.jpg',
  'https://www.themealdb.com/images/media/meals/1520084413.jpg',
]

const Hero = () => {
  return (
    <div className='hero-container'>
        <div className="hero-text">
              <div className="hero-line" />
              <h1>Discover delicious recipes for every occasion..</h1>
              <p>Ready to tantalize your taste buds? Dive into our endless recipe library and find your next food adventure.</p>
              <a href="#recipies"><button>Recipies</button></a>
        </div>
        <div className="hero-images">
            <span className='span1'>
              <img src={heroImages[1]} alt="Featured recipe" />
              <img src={heroImages[3]} alt="Featured recipe" />
            </span>
            <span className='span2'>
              <img src={heroImages[2]} alt="Featured recipe" />
              <img src={heroImages[0]} alt="Featured recipe" />
            </span>
        </div>
    </div>
  )
}

export default Hero
