import React from 'react'
import { assets } from '../../assets/assets'
import { Outlet, useNavigate } from 'react-router'
import Sidebar from '../../components/admin/Sidebar';

const Layout = () => {

    const navigate = useNavigate();

    const logOut = () => {
        navigate('/')
    }

    return (
        <>
            <div className='flex justify-between items-center py-2 h-[70px] px-4 sm:px-12 border-b border-gray-200'>
                <img onClick={() => ('/')} src={assets.logo} alt="" className='w-32 sm:w-40 cursor-pointer' />

                <button onClick={logOut} className='rounded-full text-sm cursor-pointer bg-primary text-white px-8 py-2'>
                    Logout
                </button>
            </div>

            <div className='flex h-[calc(100vh-70px)]'>
                <Sidebar />
                <Outlet />
            </div>
        </>
    )
}

export default Layout