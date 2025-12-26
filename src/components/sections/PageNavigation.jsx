import React from 'react'

const PageNavigation = () => {
  return (
    <div className='mx-12 pb-9 pt-7 flex justify-between font-semibold text-black/80 align-baseline'>
        <h1 className=' text-[24px] '>Men</h1>
        <nav className=' '>
            <ul className=' flex space-x-5 text-[16px]'>
                <li className='py-1 hover:text-gray-500'><a href="">Shoes</a></li>
                <li className='py-1 hover:text-gray-500'><a href="">Clothing</a></li>
                <li className='py-1 hover:text-gray-500'><a href="">accessories</a></li>
            </ul>
        </nav>
        <div></div>
    </div>
  )
}

export default PageNavigation