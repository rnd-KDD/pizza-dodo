import './App.css'
import Footer from './components/footer/footer'
import TopFooter from './components/footer/TopFooter'
import Header from './components/header/MainHeader'
import TopBar from './components/header/TopBar'

function App() {

  return (
    <>
      <TopBar />
      <div className="line"></div>
      <Header />


      <TopFooter />
      <Footer />
    </>
  )
}

export default App
