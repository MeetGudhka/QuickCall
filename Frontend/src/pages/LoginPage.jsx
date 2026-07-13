
import React, { useState } from 'react'
import { ShipWheel } from 'lucide-react';
import { Link } from 'react-router';
import useLogin from '../hooks/useLogin.js';

const LoginPage = () => {

  const [loginData,setLoginData] = useState({
    email: "",
    password: ""
  });

  // const queryClient = useQueryClient();

  // const {mutate: loginMutation,isPending,error}=useMutation({
  //   mutationFn: login,
  //   onSuccess: ()=>queryClient.invalidateQueries({queryKey: ['authUser']}),
  // });

  //the above commented code is done with the help of custom hooks 
  //the commented code is performing the same as it is done by custom hooks


  // the below oneline code had used custom hook which perform same task as the the above commented code
  const {isPending,error,loginMutation}=useLogin();


  const handleLogin=(e)=>{
    e.preventDefault();
    loginMutation(loginData)
  }

  return (
    <div className='h-screen flex justify-center items-center p-4 sm:p-6 md:p-8' data-theme="forest">
      <div className='border-4 border-primary/25 flex flex-col lg:flex-row w-full max-w-5xl mx-auto bg-base-100 rounded-xl shadow-lg overflow-hidden'>

        {/* LOGIN FORM - LEFT SIDE */}

        <div className='w-full lg:w-1/2 p-4 sm:p-8 flex flex-col'>
          {/* LOGO */}
          <div className='mb-4 flex items-center justify-start gap-2'>
            <ShipWheel className='size-9 text-primary'/>
            <span className='text-3xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary tracking-wider'>QuickCall</span>
          </div>

          {/* ERROR MESSAGE IF ANY */}
          {error && (
            <div className='alert alert-error mb-4'>
              <span>{error.response.data.message}</span>
            </div>
          )}

          <div className='w-full'>
            <form onSubmit={handleLogin}>

              <div className='space-y-4'>
                <div>
                  <h2 className='text-xl font-semibold'>Welcome Back</h2>
                  <p className='text-sm opacity-70'>Sign in to your account to continue your talk</p>
                </div>

                <div className='space-y-3'>

                  {/* Email */}
                  <div className='form-control w-full'>
                    <label className='label'>
                      <span className='label-text'>Email</span>
                    </label>
                    <input 
                      type="email"
                      placeholder='Enter your email e.g. test@gmail.com'
                      className='input input-bordered w-full mt-1.5'
                      value={loginData.email}
                      onChange={(e)=>setLoginData({...loginData,email: e.target.value})}
                      required
                    />
                  </div>
                  {/* Password */}
                  <div className='form-control w-full'>
                    <label className='label'>
                      <span className='label-text'>Password</span>
                    </label>
                    <input 
                      type="password"
                      placeholder='Enter password'
                      className='input input-bordered w-full mt-1.5'
                      value={loginData.password}
                      onChange={(e)=>setLoginData({...loginData,password: e.target.value})}
                      required
                    />
                  </div>
                </div>

                <button className='btn btn-primary w-full text-lg' type='submit'>
                  {isPending ? (<span><span className='loading loading-spinner loading-xs'></span> Signing in...</span>) : "Sign In"}
                </button>

                <div className='text-center mt-4'>
                  <p className='text-sx'>
                    Don't have an account?{" "}
                    <Link to="/Signup" className="text-primary hover:underline">Sign up</Link>
                  </p>
                </div>

              </div>
            </form>
          </div>
        </div>

        {/* RIGHT SIDE - IMAGE */}
        <div className='hidden lg:flex flex-col lg:w-1/2 bg-primary/10 items-center justify-center'>
          <div className='max-w-md p-8'>
            {/* Illustration */}
            <div className='relative aspect-square max-w-sm mx-auto'>
              <img src="./Video-call-bro.png" alt="Video Call Image" className='w-full h-full'/>
            </div>

            <div className='text-center space-y-3 mt-6'>
              <h2 className='text-xl font-semibold'>Connect with friends, no matter the distance.</h2>
              <p className='opacity-70'>Make friends while improving communication and language through better conversations.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoginPage