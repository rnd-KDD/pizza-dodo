import './App.css'
import Card from './components/card'
import Footer from './components/footer'
import Header from './components/header'

function App() {

  return (
    <>
      <Header />

      <main>
        <div className="container">
          <div className="vv">
            <Card text="Сырная" lin="от 39 000so`m"></Card>
            <Card text="Маргарита" lin="от 39 000so`m"></Card>
            <Card text="Чиззи Чеддер" lin="от 45 000so`m"></Card>
            <Card text="Додо" lin="от 65 000so`m"></Card>
            <Card text="Цыпленок" lin="от 45 000so`m"></Card>
            <Card text="Жюльен" lin="от 59 000so`m"></Card>
            <Card text="Аррива!" lin="от 55 000so`m"></Card>
            <Card text="Двойная" lin="от 65 000so`m"></Card>
            <Card text="Сырная" lin="от 39 000so`m"></Card>
            <Card text="Маргарита" lin="от 39 000so`m"></Card>
            <Card text="Чиззи Чеддер" lin="от 45 000so`m"></Card>
            <Card text="Додо" lin="от 65 000so`m"></Card>
            <Card text="Сырная" lin="от 39 000so`m"></Card>
            <Card text="Маргарита" lin="от 39 000so`m"></Card>
            <Card text="Чиззи Чеддер" lin="от 45 000so`m"></Card>
            <Card text="Додо" lin="от 65 000so`m"></Card>
          </div>
        </div>
      </main >

      <Footer/>
    </>
  )
}

export default App
