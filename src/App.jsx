
import { BrowserRouter, Routes,Route } from 'react-router-dom'
import Navbar from './pages/Navbar'
import Home from './pages/Home.jsx'
import Footer from './pages/footer.jsx'
import Products from './pages/Products.jsx'

function App() {

  return (
    <>
      <div>
         <BrowserRouter>
            <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/products" element={<Products/>} />
      </Routes>
      <Footer/>
    </BrowserRouter>

      </div>
    </>
  )
}

export default App
