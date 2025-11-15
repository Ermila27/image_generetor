import React,{useContext} from 'react'
import Nav from './Nav'
import Formcontext from '../context/Formcontext'
import { formcontext } from '../context/Formcontext'
import Footer from './Footer'
const Layout = ({ children }) => {
  return (
    <Formcontext>
         
           <Nav/>
         { children }  
         <Footer/>      
    </Formcontext>
  )
}

export default Layout
