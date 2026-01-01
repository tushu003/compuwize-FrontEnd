'use client'
import React from 'react'
import AuthLayout from './AuthLayout'
import Image from 'next/image'
import successImg from '@/public/images/auth/success.png'
import { useRouter } from 'next/navigation'

export default function ResetPasswordSuccess() {

    const router = useRouter()

const handleSubmit= ()=>{
    router.push('/client/log-in')
}


  return (
    <AuthLayout className='flex-1 flex items-center justify-center px-4 sm:px-6   z-50'>

         <div className=" max-w-[590px] mx-auto">
        <div className=" flex justify-center">
          <Image src={successImg} alt="success image" />
        </div>
        <div className=" my-8">
        <h2 className=" text-white text-[32px] font-bold text-center">
          You're successfully changed  <br /> your password
        </h2>
          <p className=" text-white text-sm text-center mt-3">Password updated! You’re all set to continue</p>
        </div>
        <button onClick={handleSubmit} className=" bg-[#FE5000] text-white w-full text-base sm:text-lg font-bold py-4 sm:py-5 rounded-xl cursor-pointer mt-6 sm:mt-8 hover:bg-[#909296] transition-all ease-in duration-200">Back to Login</button>
      </div>
    </AuthLayout>
  )
}
