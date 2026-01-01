'use client'
import React from 'react'
import Image from 'next/image'
import logo from '@/public/images/auth/logo.png'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import AuthLayout from './AuthLayout'
 

export default function ForgotPassword() {
  const router = useRouter()

const handleSubmit =()=>{
      router.push('/client/verify-otp-forgot-password')
}

  return (
    <AuthLayout className=' z-50'>
      <div className="w-full pt-16 px-4 sm:px-6 z-50 max-w-[490px] mx-auto">
        <div className="flex justify-center items-center">
          <Image src={logo} alt="logo" />
        </div>
        <div className="flex flex-col items-center mt-14">
          <h2 className="text-white text-2xl font-semibold">
            Reset your password
          </h2>
          <p className="text-white text-sm text-center leading-[140%] mt-3">
            Enter your email address and we'll send you <br />
            password reset instructions.
          </p>
        </div>
        <div className="">
          <div className="flex flex-col my-6 sm:my-8">
            <label
              htmlFor="email"
              className="text-white text-sm font-medium mb-2"
            >
              Registered Email <span className="text-[#E03137]">*</span>
            </label>
            <input
              id="email"
              type="text"
              placeholder="Input your registered email"
              className="w-full border border-[#383A3F] py-3 sm:py-4 px-4 sm:px-5 rounded-md placeholder:text-sm placeholder:text-[#909296] text-white bg-transparent focus:border-[#FE5000] focus:ring-1 focus:ring-[#FE5000] focus:outline-none transition-colors"
            />
          </div>

          <button
            type="submit"
            onClick={handleSubmit}
            className="bg-[#FE5000] text-white w-full text-base sm:text-lg font-bold py-4 sm:py-5 rounded-xl cursor-pointer hover:bg-[#909296] transition-all ease-in duration-200 mb-4"
          >
            {" "}
            Send Code{" "}
          </button>
        </div>

        <Link
          href="/client/log-in"
          className="flex justify-center border border-[#383A3F] hover:border-[#FE5000] transition-all ease-in-out duration-200 text-white text-base font-bold py-4 sm:py-5 rounded-xl"
        >
          Back To Login
        </Link>
      </div>
    </AuthLayout>
  );
}