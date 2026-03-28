"use client"
import Image from 'next/image'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function Navbar(){
        const router = useRouter();

  return (
    <>
      <nav className="bg-blue-100/40 flex flex-row p-6 items-center justify-around">
        <h1 className="font-sans font-extrabold text-blue-700 text-3xl tracking-tight">NEXUS</h1>
        <ul className="text-gray-800">All</ul>
        <ul className="text-gray-800">Electronics</ul>
        <ul className="text-gray-800">Furniture</ul>
        <ul className="text-gray-800">Fashion</ul>
        <ul className='text-gray-800'>Accessories</ul>
        <SearchBar />
        <button>
          <img src="https://img.icons8.com/?size=100&id=59997&format=png&color=000000" alt="Cart" className="w-6 h-6 " />
        </button>
      </nav>
    </>
  );
}

function SearchBar(){
  return (
    <>
      <div className="rounded-4xl bg-white p-2 text-gray-900 px-10 font-light items-center flex">
        <input type="text" placeholder="Search for products..." className=' outline-none w-lg'></input>
        <button type="submit" className=' outline-none'>
          <img src="https://img.icons8.com/?size=100&id=59878&format=png&color=000000" alt="Search" className="w-5 h-5 " />
        </button>
      </div>
    </>
  );
}


