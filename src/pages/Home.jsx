import React from 'react'
import HeroSection from '../components/Home/HeroSection'
import BannerGrid from '../components/Home/BannerGrid'
import Slider from '../components/Home/Slider'
import Values from '../components/Home/Values'
import PromoBanner from '../components/Home/PromoBanner'
import BlogSection from '../components/Home/BlogSection'
import NewsLetter from '../components/Home/NewsLetter'

const Home = () => {
  return (
    <>
    <HeroSection />
    <BannerGrid/>
    <Slider />
    <Values />
    <PromoBanner/>
    <BlogSection/>
    <NewsLetter/>
    </>
  )
}

export default Home