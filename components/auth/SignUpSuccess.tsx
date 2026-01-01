'use client'
import React, { useState } from "react";
import Image from "next/image";
import successImg from "@/public/images/auth/success.png";
import { useRouter } from "next/navigation";
import AuthLayout from "./AuthLayout";
 
 

export default function SignUpSuccess() {
  const [loading, setLoading] = useState(false);

  const router = useRouter()

const handleSubmit =()=>{
     setLoading(true);
    router.push('/dashboard')
    setLoading(false);
}


  return (

    <div>
      {loading ? (
   <AuthLayout>
  <div className="flex justify-center items-center min-h-screen fixed inset-0  ">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#FE5000]"></div>
  </div>
</AuthLayout>
      ):
      
    <AuthLayout className=" flex-1 flex items-center justify-center px-4 sm:px-6 z-20">
      <div className=" max-w-[590px] mx-auto">
        <div className=" flex justify-center">
          <Image src={successImg} alt="success image" />
        </div>
        <div className=" my-8">
        <h2 className=" text-white text-[32px] font-bold text-center">
          Account Created Successfully
        </h2>
          <p className=" text-white text-sm text-center mt-3">Welcome aboard! Your account setup is complete.</p>
        </div>
        <button onClick={handleSubmit} className=" bg-[#FE5000] text-white w-full text-base sm:text-lg font-bold py-4 sm:py-5 rounded-xl cursor-pointer mt-6 sm:mt-8 hover:bg-[#909296] transition-all ease-in duration-200">Go to Dashboard</button>
      </div>
    </AuthLayout>
      }
     
    </div>


  );
}