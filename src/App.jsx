import { useState,useCallback,useEffect,useRef} from 'react'
import "./CSS/font.css"
import "./CSS/color.css"
import "./CSS/style.css"
import Footer from './HTML/footer.jsx'
import Home from './HTML/home.jsx'
import {BrowserRouter,Routes,Route } from 'react-router-dom'
import ItemList from './HTML/itemlist.jsx'
import Item from './HTML/item.jsx'
import Cart from './HTML/cart.jsx'
function App() {
  return(
    <>
    <BrowserRouter>
  <Routes>
    <Route path='/' element={<Home/>}></Route>
    <Route path='/:itemlist' element={<ItemList/>}></Route>
    <Route path='/:itemlist/:item' element={<Item/>}></Route>
    <Route path='/cart' element={<Cart/>}></Route>
  </Routes>
  
  <Footer/>
  </BrowserRouter>
  </>
  )
}

export default App
