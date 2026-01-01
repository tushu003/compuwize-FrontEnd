'use client'
import React from 'react'
import AuthLayout from './AuthLayout'
import Image from 'next/image'
import logo from '@/public/images/auth/logo.png'
import { useRouter } from 'next/navigation'
 

export default function ResetPassword() {
  const router = useRouter()


const handleSubmit =(e: React.FormEvent)=>{
     e.preventDefault()
    router.push('/client/reset-password-success')
}

  return (
    <AuthLayout className=' z-50 mx-5 lg:mx-0'>
      <div className=' max-w-[490px] mx-auto mt-16  '>

    
      <div className=' flex items-center justify-center'>
      <Image src={logo} alt='logo'/>

      </div>
        <p className=' text-center mt-16 text-white text-2xl font-semibold'>Set new password</p>

          <form  onSubmit={handleSubmit} className=" mt-6 sm:mt-8">
                <div className="space-y-4 sm:space-y-6">
                  <div className="flex flex-col">
                    <label
                      htmlFor="email"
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
                  <div className="flex flex-col">
                    <label
                      htmlFor="password"
                      className="text-white text-sm font-medium mb-2"
                    >
                      Confirm Password <span className="text-[#E03137]">*</span>
                    </label>
                    <input
                      id="password"
                      type="password"
                      placeholder="Input your password"
                      className="border border-[#383A3F] py-3 sm:py-4 px-4 sm:px-5 rounded-md placeholder:text-sm placeholder:text-[#909296] text-white bg-transparent focus:border-[#FE5000] focus:ring-1 focus:ring-[#FE5000] focus:outline-none transition-colors"
                    />
                  </div>

                  
                </div>
                <input
                  type="submit"
                  value="Reset Password"
                  className="bg-[#FE5000] text-white w-full text-base sm:text-lg font-bold py-4 sm:py-5 rounded-xl cursor-pointer mt-6 sm:mt-8 hover:bg-[#909296] transition-all ease-in duration-200"
                />
              </form>

      </div>
    </AuthLayout>
  )
}
