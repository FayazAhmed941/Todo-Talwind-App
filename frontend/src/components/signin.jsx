import React from 'react';
import { useState } from 'react';
import {useNavigate} from 'react-router-dom'
const SigninPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const handleSignin = (e) => {
    e.preventDefault(); 
    fetch('http://localhost:3000/auth/signin', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },  
        credentials: 'include',
        body: JSON.stringify({"email":email, "password":password})
    })
    .then(response => {
      if(!response.ok){
        response.json().then(data => {         
          alert(data.msg)
          throw new Error(data.msg)
        })
      }
      return response.json()
    })
    .then(data => {
        console.log(data);
        if(data.redirect){
          navigate(data.redirect);
        }
    })
    .catch(error => {
        console.error(error);
    }); 
}
  return (
    <div className="bg-[#0f0f1a] text-[#f0f0f0] flex justify-center items-center min-h-screen p-8">
      <div className="bg-[#1a1a2e] p-12 rounded-[1rem] shadow-[0_8px_30px_rgba(0,0,0,0.5)] max-w-[400px] w-full text-center">
        <h2 className="text-[2rem] text-[#00f5c3] mb-2">Welcome Back</h2>
        <p className="text-[#cfcfcf] text-base mb-8">Sign in to continue organizing your tasks.</p>
        <form className="flex flex-col gap-4" onSubmit={(e)=> handleSignin(e)}>
          <input type="email" placeholder="Email Address" name='email' className="py-3 px-4 rounded-[8px] border-none text-base bg-[#2e2e40] text-white placeholder-[#aaa]" onChange={(e) => setEmail(e.target.value)} />
          <input type="password" placeholder="Password"  name='password' className="py-3 px-4 rounded-[8px] border-none text-base bg-[#2e2e40] text-white placeholder-[#aaa]" onChange={(e) => setPassword(e.target.value)}/>
          <button type="submit" className="bg-[#00f5c3] text-[#0f0f1a] py-3 px-4 rounded-[8px] text-base font-bold cursor-pointer transition-colors duration-300 ease-in-out hover:bg-[#00c9a7]">Sign In</button>
        </form>
        <p className="mt-6 text-[0.95rem] text-[#aaa]">
          Don’t have an account? <a href="#" className="text-[#00f5c3] no-underline hover:underline">Sign Up</a>
        </p>
      </div>
    </div>
  );
};

export default SigninPage;
