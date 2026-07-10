import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MyNavbar from './components/MyNavbar'
import Home from './components/Home'
import Detail from './components/Detail'
import Cronologia from './components/Cronologia'
import Footer from './components/Footer'
import './App.css'

//DA GUARDARE MOBILE A 480

function App() {
  return(
 <BrowserRouter>
 <div className="d-flex flex-column min-vh-100">
 <MyNavbar />
 <main className="flex-grow-1">
 <Routes>
  <Route path='/' element = {<Home />}/>
  <Route path='/details/:city' element = {<Detail />}/>
  <Route path='/cronologia' element = {<Cronologia />}/>
 </Routes>
 </main>
 <Footer />
 </div>
 </BrowserRouter>
)}

export default App
