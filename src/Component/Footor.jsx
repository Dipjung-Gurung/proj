import React from 'react'
import { assets } from '../assets/frontend_assets/assets'

const Footor = () => {
  return (
    <div>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
        <div>
            <img src={assets.logo} className='mb-5 w-32' alt="" />
            <p className='w-full md:w-2/3 text-gray-700'>Grab The Opportunity To Get Hands On The Best Products</p>
        </div>

        <div>
            <p className='text-xl font-medium mb-5'>COMPANY</p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                <li>Home</li>
                <li>About Us</li>
                <li>Delivery</li>
                <li>Privacy Policy</li>
            </ul>
        </div>
        <div>
            <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                <li>+977 9745268072</li>
                <li>grgdipjug@gmail.com</li>
               
            </ul>
        </div>
      </div>
        <div>
            <hr />
            <p className='text-center py-5 text-sm'>Copyright @2026 grgdeep.com All Right Reserves</p>
        
        </div>
    </div>
  )
}

export default Footor
