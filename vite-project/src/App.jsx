import Header from './component/Header.jsx';
import Hero from './component/Hero';
import Contact from './component/Contact.jsx';
import Footer from './component/Footer.jsx';

const App = () => {
  return (
    <div>
      <Header />
      <Hero />
      <Contact />
      <Footer />
      <h1>{new Date().getFullYear()}</h1>
      <h1 style={
        {color: 'red'}
      }>{new Date().getTime()}</h1> 
    </div>
  )
}

export default App;