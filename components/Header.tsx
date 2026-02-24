"use client"
// logo replaced with text brand
import Link from 'next/link'
import React from 'react'
import { SITE } from '@/config/site'

const Header = () => {

    const [isMenuOpen, setIsMenuOpen] = React.useState(false)

    return (
        <header className='lg:px-32 md:px-16 py-10 px-5 flex relative justify-start items-center'>
            <Link href="/">
                <span className="text-4xl font-extrabold text-very-dark-violet">{SITE.name}</span>
            </Link>

            <button className='sm:hidden absolute right-5' onClick={() => setIsMenuOpen(prevState => !prevState)}>
                <i className={`fas fa-${isMenuOpen ? 'times' : 'bars'} text-very-dark-violet text-2xl`}></i>
            </button>

            <nav className={`
                ${isMenuOpen ? 'flex' : 'hidden'}
                sm:flex sm:flex-row 
                sm:text-left text-center
                sm:w-fit w-[calc(100%-40px)]
                flex-col fixed sm:static
                top-20 items-center
                justify-between
                sm:bg-transparent bg-dark-violet
                sm:p-0 p-5
                rounded-lg
                z-50
            `}>

                

                

            </nav>
        </header>
    )
}

export default Header