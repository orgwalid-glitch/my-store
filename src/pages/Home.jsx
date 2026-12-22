import Navbar from '../components/layout/Navbar'
import Hero from '../components/layout/Hero'
import FeaturedProducts from '../components/layout/FeaturedProducts'
import Features from '../components/layout/Features'
import About from '../components/layout/About'
import Footer from '../components/layout/Footer'

function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FeaturedProducts />
        <Features />
        <About />
      </main>
      <Footer />
    </>
  )
}

export default Home