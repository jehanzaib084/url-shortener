import React from 'react'
import FooterContents from '@/components/Footer/FooterContents'
import Socials from '@/components/Footer/Socials'
import Link from 'next/link'
import { SITE } from '@/config/site'

const Footer = () => {
    return (
        <footer className='mt-36 lg:px-32 md:px-16 px-5 py-10 bg-very-dark-violet text-white'>
            <div className='flex md:flex-wrap md:flex-row flex-col gap-10 justify-between md:text-start md:items-start text-center items-center'>
                <h2 className='md:text-4xl text-3xl font-bold'>{SITE.name}</h2>


                <Socials />
            </div>

            <div className='flex flex-col md:flex-row md:justify-between md:items-center gap-5 mt-10'>
                <p className='text-center mx-auto text-sm'>&copy; {SITE.year} {SITE.name}. All rights reserved.</p>
            </div>

        </footer>
    )
}

export default Footer