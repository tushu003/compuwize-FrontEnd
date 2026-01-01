import React from 'react'
import Image from 'next/image'
import loginImg from '@/public/images/auth/sign-inImg.png'
import topLeftImg from '@/public/images/auth/top-left-bg.png'
import bottomRightImg from '@/public/images/auth/bottom-right-bg.png'
import googleImg from '@/public/images/auth/google.svg'
import appleImg from '@/public/images/auth/apple.svg'
import Link from 'next/link'
import logo from '@/public/images/auth/logo.png'

export default function Login() {
  return (
    <div className="min-h-screen flex flex-col   mx-auto">
      <div className="flex flex-col lg:flex-row flex-1">
        {/* Left Side - Image (62%) and Text (38%) */}
        <div className="w-full lg:w-1/2 hidden lg:flex flex-col auth_left_shadow ">
          {/* Image - 62% height */}
          <div className="relative w-full h-[62vh]">
            <Image
              src={loginImg}
              alt="sign in img"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Text Section - 38% height */}
          <div className="h-[38vh] bg-[#1D1D1D] px-12 pt-[76px] pb-28 border-t-4 border-[#FE5000]">
            <div className="">
              <Image src={logo} alt="logo" />
              <h2 className="text-white   text-5xl font-bold leading-[130%] my-4">
                Welcome back
                <br />
                to SnapTap
              </h2>
              <p className="text-white text-lg">
              Manage your reviews and reputation in one place
              </p>
            </div>
          </div>
        </div>

        {/* Right Side - Content */}
        <div className="w-full lg:w-1/2 px-4 sm:px-6 lg:px-0 flex items-center justify-center py-8 lg:py-0 relative">
          <div className="absolute top-0 left-0 z-10">
            <Image src={topLeftImg} alt="top left image " />
          </div>
          <div className="absolute bottom-0 right-0">
            <Image src={bottomRightImg} alt="top left image" />
          </div>
          <div className="w-full max-w-[490px] z-50 flex flex-col justify-between min-h-full">
            
            <div className="flex-1 flex flex-col justify-center">
                    <h1 className=' text-white text-center text-2xl font-semibold '>Login first to your account</h1>
              <form action="" className=" mt-6 sm:mt-8">
                <div className="space-y-4 sm:space-y-6">
                  <div className="flex flex-col">
                    <label
                      htmlFor="email"
                      className="text-white text-sm font-medium mb-2"
                    >
                     Email Address <span className="text-[#E03137]">*</span>
                    </label>
                    <input
                      id="email"
                      type="text"
                      placeholder="example@company.com"
                      className="border border-[#383A3F] py-3 sm:py-4 px-4 sm:px-5 rounded-md placeholder:text-sm placeholder:text-[#909296] text-white bg-transparent focus:border-[#FE5000] focus:ring-1 focus:ring-[#FE5000] focus:outline-none transition-colors"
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
                      className="border border-[#383A3F] py-3 sm:py-4 px-4 sm:px-5 rounded-md placeholder:text-sm placeholder:text-[#909296] text-white bg-transparent focus:border-[#FE5000] focus:ring-1 focus:ring-[#FE5000] focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
                    <div className="flex items-center gap-2">
                      <input
                        id="remember"
                        type="checkbox"
                        className="w-4 h-4"
                      />
                      <label
                        htmlFor="remember"
                        className="text-[#909296] text-sm font-medium"
                      >
                        Remember Me
                      </label>
                    </div>
                    <Link href="/client/forgot-password" className="text-[#909296] text-sm hover:underline">
                      Forgot Password
                    </Link>
                  </div>
                </div>
                <input
                  type="submit"
                  value="Login"
                  className="bg-[#FE5000] text-white w-full text-base sm:text-lg font-bold py-4 sm:py-5 rounded-xl cursor-pointer mt-6 sm:mt-8 hover:bg-[#909296] transition-all ease-in duration-200"
                />
              </form>

              <div className="flex items-center py-6 sm:py-7">
                <div className="flex-1 h-px bg-[#F1F2F4]"></div>
                <span className="px-3 sm:px-4 text-[#909296] text-sm font-medium">
                  Or login with
                </span>
                <div className="flex-1 h-px bg-[#F1F2F4]"></div>
              </div>

              {/* other login options */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-center">
                <button className="border border-[#E9EAEC] py-3 sm:py-4 px-4 sm:px-6 w-full flex items-center justify-center gap-3 rounded-xl cursor-pointer hover:bg-gray-800 transition-colors">
                  <Image
                    src={googleImg}
                    alt="google"
                    className="w-5 h-5 sm:w-6 sm:h-6"
                  />
                  <span className="text-white text-sm sm:text-base">
                    Google
                  </span>
                </button>
                <button className="border border-[#E9EAEC] py-3 sm:py-4 px-4 sm:px-6 w-full flex items-center justify-center gap-3 rounded-xl cursor-pointer hover:bg-gray-800 transition-colors">
                  <Image
                    src={appleImg}
                    alt="apple"
                    className="w-5 h-5 sm:w-6 sm:h-6"
                  />
                  <span className="text-white text-sm sm:text-base">Apple</span>
                </button>
              </div>

              <p className="text-sm text-[#A0AEC0] font-medium text-center mt-6 sm:mt-8 flex items-center gap-2 justify-center">
                You're new in here?{" "}
                <Link
                  href="/client/sign-up"
                  className="text-[#FE5000] hover:underline"
                >
                  Create Account
                </Link>
              </p>
            </div>

            {/* Footer - positioned at bottom */}
            <div className="mt-auto pt-8 pb-6">
              <p className="text-sm text-[#A0AEC0] text-center">
                © 2025 snaptap. All rights reserved.{" "}
                <Link href="#" className="text-[#FE5000] hover:underline mx-1">
                  Terms & Conditions
                </Link>{" "}
                <Link href="#" className="text-[#FE5000] hover:underline mx-1">
                  Privacy Policy
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}