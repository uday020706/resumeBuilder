// "use client"
import React from 'react'
import Link from 'next/link'
const Navbar = () => {
    return (
        <div>
            <nav className='flex justify-between items-center px-6 py-4 bg-white shadow-md'>
                <Link href="/" className='text-2xl font-bold text-blue-600' >ResumeBuilder</Link>
                <div className='space-x-6'>
                    <Link href="/templates" className='hover:text-blue-600'>Templates</Link>
                    <Link href="/dashboard" className='hover:text-blue-600'>Dashboard</Link>
                    <Link href="/login" className='px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700'>Login</Link>
                </div>
            </nav>
        </div>
    )
}

export default Navbar
