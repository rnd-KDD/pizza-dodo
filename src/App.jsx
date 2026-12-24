import './App.css'
import Footer from './components/footer/footer'
import TopFooter from './components/footer/TopFooter'
import Header from './components/header/MainHeader'
import TopBar from './components/header/TopBar'
import Main from './components/main/main'

function App() {

  return (
    <>
      <TopBar />
      <div className="line"></div>
      <Header />

<main>
  <div className="main_left">
    <Main/>
  </div>
</main>

      <TopFooter />
      <Footer />
    </>
  )
}

export default App
