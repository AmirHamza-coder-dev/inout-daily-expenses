import React from 'react'
import Sidebar from '../Component/Sidebar'
import Dashboard from './Dashboard'
import CreateAccount from '../Component/CreateAccount'


const Home = () => {
  return (
   <section className='py-12'>
     <div className='container grid grid-cols-12'>
       
       
       <div className='col-span-3 '>
         <Sidebar/>  
         {/* <CreateAccount/>        */}
       </div>


       <div className='col-span-9 '>
        <Dashboard/>
       </div>

    

      
    </div>

   </section>
  )
}

export default Home
