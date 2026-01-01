import Image from 'next/image';
import Link from 'next/link'
import React from 'react'
import googleImg from '@/public/images/auth/google.svg'
import appleImg from '@/public/images/auth/apple.svg'
import rightImg from '@/public/images/auth/sign-up-right.png'

export default function SignUp() {
  return (
    <div className="w-full min-h-screen">
      <div className="flex flex-col lg:flex-row">
        {/* Left Side - Form */}
        <div className="signUp_left_side w-full lg:w-1/2 mt-8 lg:mt-16 px-4 sm:px-6 lg:px-0">
          <div className="max-w-full sm:max-w-[490px] mx-auto">
            <h2 className="text-white text-2xl sm:text-[32px] leading-[130%] font-semibold text-center">
              Sign Up Today, Simplify Review <br className="hidden sm:block" /> Management
            </h2>
            <p className="text-base sm:text-lg text-[#FFFFFF] leading-[150%] text-center mt-4">
              Grow trust through reviews
            </p>

            <form action="" className="mt-6 sm:mt-8">
              <div className="space-y-4 sm:space-y-6">
                <div className="flex flex-col">
                  <label
                    htmlFor="name"
                    className="text-white text-sm font-medium mb-2"
                  >
                    Name <span className="text-[#E03137]">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Input your full name"
                    className="border border-[#383A3F] py-3 sm:py-4 px-4 sm:px-5 rounded-md placeholder:text-sm placeholder:text-[#909296] text-white bg-transparent  focus:border-[#FE5000] focus:ring-1 focus:ring-[#FE5000] focus:outline-none transition-colors"
                  />
                </div>
                <div className="flex flex-col">
                  <label
                    htmlFor="email"
                    className="text-white text-sm font-medium mb-2"
                  >
                    Work Email <span className="text-[#E03137]">*</span>
                  </label>
                  <input
                    id="email"
                    type="text"
                    placeholder="example@company.com"
                    className="border border-[#383A3F] py-3 sm:py-4 px-4 sm:px-5 rounded-md placeholder:text-sm placeholder:text-[#909296] text-white bg-transparent  focus:border-[#FE5000] focus:ring-1 focus:ring-[#FE5000] focus:outline-none transition-colors"
                  />
                </div>
                <div className="flex flex-col">
                  <label
                    htmlFor="password"
                    className="text-white text-sm font-medium mb-2"
                  >
                    Password <span className="text-[#E03137]">*</span>
                  </label>
                  <input
                    id="password"
                    type="password"
                    placeholder="Input your password"
                    className="border border-[#383A3F] py-3 sm:py-4 px-4 sm:px-5 rounded-md placeholder:text-sm placeholder:text-[#909296] text-white bg-transparent  focus:border-[#FE5000] focus:ring-1 focus:ring-[#FE5000] focus:outline-none transition-colors"
                  />
                </div>
                <div className="flex flex-col">
                  <label
                    htmlFor="confirm-password"
                    className="text-white text-sm font-medium mb-2"
                  >
                    Retype Password <span className="text-[#E03137]">*</span>
                  </label>
                  <input
                    id="confirm-password"
                    type="password"
                    placeholder="Input your password"
                    className="border border-[#383A3F] py-3 sm:py-4 px-4 sm:px-5 rounded-md placeholder:text-sm placeholder:text-[#909296] text-white bg-transparent  focus:border-[#FE5000] focus:ring-1 focus:ring-[#FE5000] focus:outline-none transition-colors"
                  />
                </div>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
                  <div className="flex items-center gap-2">
                    <input id="remember" type="checkbox" className="w-4 h-4" />
                    <label
                      htmlFor="remember"
                      className="text-[#909296] text-sm font-medium"
                    >
                      Remember Me
                    </label>
                  </div>
                  <Link href="/client/forgot-password" className="text-[#909296] text-sm">
                    Forgot Password
                  </Link>
                </div>
              </div>
              <input
                type="submit"
                value="Create Account"
                className="bg-[#FE5000] text-white w-full text-base sm:text-lg font-bold py-4 sm:py-5 rounded-xl cursor-pointer mt-6 sm:mt-8 hover:bg-[#909296] transition-all ease-in duration-200"
              />
            </form>

            {/* Divider */}
            <div className="flex items-center py-6 sm:py-7">
              <div className="flex-1 h-px bg-[#F1F2F4]"></div>
              <span className="px-3 sm:px-4 text-[#909296] text-sm font-medium">
                Or login with
              </span>
              <div className="flex-1 h-px bg-[#F1F2F4]"></div>
            </div>

            {/* Social Login Buttons */}
            <div className='flex flex-col sm:flex-row gap-3 sm:gap-4 items-center'>
              <button className='border border-[#E9EAEC] py-3 sm:py-4 px-4 sm:px-6 w-full flex items-center justify-center gap-3 rounded-xl cursor-pointer hover:bg-gray-800 transition-colors'>
                <Image src={googleImg} alt='google' className="w-5 h-5 sm:w-6 sm:h-6"/>
                <span className='text-white text-sm sm:text-base'>Google</span>
              </button>
              <button className='border border-[#E9EAEC] py-3 sm:py-4 px-4 sm:px-6 w-full flex items-center justify-center gap-3 rounded-xl cursor-pointer hover:bg-gray-800 transition-colors'>
                <Image src={appleImg} alt='apple' className="w-5 h-5 sm:w-6 sm:h-6"/>
                <span className='text-white text-sm sm:text-base'>Apple</span>
              </button>
            </div>
            
            <p className='text-sm text-[#A0AEC0] font-medium text-center mt-6 sm:mt-8'>
              Already have an account? <Link href='/client/log-in' className='text-[#FE5000] hover:underline'>Login Here</Link>
            </p>
            <p className='text-sm text-[#A0AEC0]   text-center  mt-20 mb-6'>
             © 2025snaptap. Al rights reserved. <Link href='#' className='text-[#FE5000] hover:underline'>Terms & Conditions  </Link>
              <Link href='#' className='text-[#FE5000] hover:underline'>Terms & Conditions  </Link>
            </p>
          </div>
        </div>

      {/* Right Side - Content */}
<div className="signUp_right_side w-full lg:w-1/2 mt-8 lg:mt-0 px-4 sm:px-6 lg:px-0 bg-[#1A1C22] lg:min-h-screen lg:flex flex-col hidden">
  <div className='lg:mt-16 lg:pl-8 text-center lg:text-left'>
    <h2 className='text-white text-2xl sm:text-[32px] font-bold'>
      Create Your SnapTap Account!
    </h2>
    <p className='text-white text-base mt-3 sm:mt-4'>
      Send review requests, get customer feedback, and boost <br className="hidden sm:block" />
      your online presence, all in one app.
    </p>
  </div>
  <div className='flex justify-center lg:justify-end mt-6 sm:mt-8 lg:mt-[76px] flex-1'>
    <Image 
      src={rightImg} 
      alt='signup img' 
      className='w-full max-w-[500px] lg:max-w-[600px] xl:max-w-[700px] h-auto pb-7'
      priority
    />
  </div>
</div>
      </div>
    </div>
  );
}