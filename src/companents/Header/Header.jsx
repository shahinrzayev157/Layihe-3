import React from 'react'

const Header = () => {
    return (
        <>
            <div className='w-full h-[100px] flex justify-between items-center px-[50px]'>
                <h1 className='font-semibold text-[18px]'>Watermelon shop</h1>
                <nav>
                    <ul className='flex gap-[25px]  '>
                        <li className='font-semibold text-[18px] pt-[5px]'>Home</li>
                        <li className='font-semibold text-[18px] pt-[5px]'>About</li>
                        <li className='font-semibold text-[18px] pt-[5px]'>Contact</li>
                        <button className='border bg-black text-white w-[70px] h-[40px] rounded-[9px]'>Login</button>
                    </ul>
                </nav>
            </div>
        </>
    )
}

export default Header