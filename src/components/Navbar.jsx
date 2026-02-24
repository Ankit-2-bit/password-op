import React from 'react'

const Navbar = () => {
    return (
        <nav className='bg-slate-800 text-white md:w-full'>
            <div className="mycontainer  px-4 py-5 h-14 flex justify-between items-center">

                <div className="logo font bold "> 
                    <span className="text-green-500">&lt;</span>
                    Pass
                    <span className="text-green-500">OP/&gt;</span>
                    
                    </div>
        
                <button className='text-white h-10 bg-green-500 my-5 px-2  rounded-full flex gap-2 justify-between items-center ring-white ring-1 hover:ring-2 hover:ring-green-500 hover:bg-green-400 cursor-pointer ' onClick={() => { window.open('https://github.com/ankitdehariya/password-op') }}>
                    <img className='invert w-10 p-1  ' src="/icons/github.svg" alt="github logo" />
                    <span className='font-bold'>Github</span>

                </button>
            </div>
        </nav>
    )
}

export default Navbar
