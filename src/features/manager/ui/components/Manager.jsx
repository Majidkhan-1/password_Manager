import React from 'react'
import Main from './Main'
import Navbar from './Navbar'


const Manager = () => {
 
  return (
      <>
      <div className="relative flex min-h-screen flex-col">
       <Navbar/>
      <div className="fixed inset-0 z-[-2] bg-[#000000] bg-[radial-gradient(#ffffff33_1px,#00091d_1px)] bg-[size:20px_20px]"></div>
      <Main />

      </div>
     

      </>
  )
}

export default Manager