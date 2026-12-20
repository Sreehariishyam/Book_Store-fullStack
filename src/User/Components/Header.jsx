import React, { useEffect, useState } from 'react'
import { FaBars, FaFacebookSquare, FaInstagram, FaPowerOff, FaTwitter, FaUser } from 'react-icons/fa'
import { FaGear } from 'react-icons/fa6'
import { Link } from 'react-router-dom'
import axiosInstance from '../../API/axiosInstance'

function Header() {

const [toggle,setToggle] = useState(false)

const [dp,setDp] = useState("")  // store profile picture

const [token,setToken] = useState("")

const [dropDown,setDropDown] = useState(false)

const [userId,setUserId] = useState("")

useEffect(()=>{
  if(sessionStorage.getItem("token") && sessionStorage.getItem("users")){
    const userToken = sessionStorage.getItem("token")
    const user = JSON.parse(sessionStorage.getItem("users"))
    setDp(user?.picture)
   
    setToken(userToken)

    setUserId(user?._id)
  }
},[token])
console.log(token);

  return (
    <>
    {/* Header top part */}
      <div className='grid grid-cols-3 p-3'>
        {/* Logo */}
        <div className='flex items-center'>
          <img width={'50px'} height={'50px'} src="https://png.pngtree.com/png-vector/20241120/ourmid/pngtree-vibrant-collection-of-stationery-items-featuring-books-and-pencils-for-learning-png-image_14499688.png" alt="logo" />
          <h1 className='text-2xl ms-3 font-bold md:hidden'>Bookstore</h1>
        </div>
        {/* Title */}
        <div className='md:flex justify-center items-center hidden'>
          <h1 className='text-3xl font-bold'>Bookstore</h1>
        </div>
        {/* Login */}
        <div className='md:flex items-center justify-end hidden'>
          <FaInstagram/>
          <FaTwitter className='mx-2'/>
          <FaFacebookSquare/>
          {
            !token ?
            <Link to={'/login'} className='flex justify-center items-center ms-5 border rounded px-3 py-2 hover:bg-black hover:text-white'><FaUser className='me-1'/>Login</Link>
            :
            <div>
              {/* profile icon */}
              <button onClick={()=>setDropDown(!dropDown)} className='shadow-sm rounded hover:bg-gray-100 ms-1 p-1'>
                <img width={'35px'} height={'35px'} style={{borderRadius:'50%'}} src={dp==""?"https://png.pngtree.com/png-vector/20231019/ourmid/pngtree-user-profile-avatar-png-image_10211467.png":dp.startsWith("https://lh3.googleusercontent.com")?dp:`${axiosInstance.defaults.baseURL}/uploads/${dp}`} alt="profile icon" />
              </button>
              {/* dropdown menu */}
              {
                dropDown &&
                <div className='bg-white absolute right-0 z-10 w-40 p-2 shadow rounded mt-2 ring-1 ring-black/9'>
                {/* Profile Link */}
                <Link to={`/profile/${userId}`} className='flex items-center text-gray-600 text-sm px-3 py-2'><FaGear className='me-2'/>Profile</Link>
                {/* Logout Button */}
                <button className='flex items-center text-gray-600 text-sm px-3 py-2'><FaPowerOff className='me-2'/>Logout</button>
              </div>
              }
            </div>
          }
        </div>
      </div>
       {/* Navigation part */}
       <nav className='bg-black w-full text-white md:flex justify-center items-center p-3'>
          {/* Menu & login at small screen */}
          <div className='flex justify-between items-center text-2xl md:hidden'>
            <button onClick={()=>setToggle(!toggle)}><FaBars/></button>
           {
            !token ?
            <Link to={'/login'} className='flex justify-center items-center ms-5 border rounded px-3 py-2 hover:bg-black hover:text-white'><FaUser className='me-1'/>Login</Link>
            :
            <div>
              {/* profile icon */}
              <button onClick={()=>setDropDown(!dropDown)} className='shadow-sm rounded hover:bg-gray-100 ms-1 p-1'>
                <img width={'35px'} height={'35px'} style={{borderRadius:'50%'}} src={dp==""?"https://png.pngtree.com/png-vector/20231019/ourmid/pngtree-user-profile-avatar-png-image_10211467.png":dp.startsWith("https://lh3.googleusercontent.com")?dp:`${axiosInstance.defaults.baseURL}/uploads/${dp}`} alt="profile icon" />
              </button>
              {/* dropdown menu */}
              {
                dropDown &&
                <div className='bg-white absolute right-0 z-10 w-40 p-2 shadow rounded mt-2 ring-1 ring-black/9'>
                {/* Profile Link */}
                <Link to={`/profile/${userId}`} className='flex items-center text-gray-600 text-sm px-3 py-2'><FaGear className='me-2'/>Profile</Link>
                {/* Logout Button */}
                <button className='flex items-center text-gray-600 text-sm px-3 py-2'><FaPowerOff className='me-2'/>Logout</button>
              </div>
              }
            </div>
          }
          </div>
          <ul className={toggle? 'flex flex-col':'md:flex hidden'}>
            <li><Link to={'/'} className='md:mx-4'>HOME</Link></li>
            <li><Link to={'/books'} className='md:mx-4'>BOOKS</Link></li>
            <li><Link to={'/contact'} className='md:mx-4'>CONTACT</Link></li>
          </ul>
       </nav>
    </>
   
  )
}

export default Header
