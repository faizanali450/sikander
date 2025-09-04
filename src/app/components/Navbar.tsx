import React from 'react'
import Link from 'next/link'

const Navbar = () => {
  return (
    <div className='flex justify-end items-end-gap-15 p-7 bg-blue-900 text-white'>
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/homepage">Homepage
        </Link>
    </div>
  )
}

export default Navbar