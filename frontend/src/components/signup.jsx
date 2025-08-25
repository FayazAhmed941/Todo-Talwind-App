import React, { useEffect } from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SignupPage = () => {  
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [profilePic, setProfilePic] = useState('');
    const navigate = useNavigate()

    const handleSignup = (e) => {
        e.preventDefault(); 
        const formData = new FormData();
        formData.append('name', name);
        formData.append('email', email);
        formData.append('password', password);  
        formData.append('profilePic', profilePic);
        
        
        fetch('http://localhost:3000/auth/signup', {
            method: 'POST',
            body: formData
        })
        .then(response => {
          if(response.status == 409){
          return response.json().then(data => {
            alert(data.msg)
            throw new Error(data.msg)
           }) 
          } 
          return response.json()
        })
        .then(data => {
            console.log(data);
            navigate("/")
        })
        .catch(error => {
            console.error(error);
        });          
 
}

  return (
    <div className="bg-[#0f0f1a] text-[#f0f0f0] flex justify-center items-center min-h-screen p-8">
      <div className="bg-[#1a1a2e] p-12 rounded-[1rem] shadow-[0_8px_30px_rgba(0,0,0,0.5)] max-w-[400px] w-full text-center">
        <h2 className="text-[2rem] text-[#00f5c3] mb-2">Create Your Account</h2>
        <p className="text-[#cfcfcf] text-base mb-8">Join MyToDo and take control of your tasks.</p>
        <form className="flex flex-col gap-4"  onSubmit={(e)=> handleSignup(e)} encType="multipart/form-data">
          <input type="text" placeholder="Full Name" className="py-3 px-4 rounded-lg border-0 text-base bg-[#2e2e40] text-white placeholder-[#aaa]" name='name' onChange={(e) => setName(e.target.value)}/>
          <input type="email" placeholder="Email Address" className="py-3 px-4 rounded-lg border-0 text-base bg-[#2e2e40] text-white placeholder-[#aaa]" name='email' onChange={(e) => setEmail(e.target.value)}/>
          <input type="password" placeholder="Password" className="py-3 px-4 rounded-lg border-0 text-base bg-[#2e2e40] text-white placeholder-[#aaa]" name='password' onChange={(e) => setPassword(e.target.value)}/>
          <input type="file" placeholder="Profile Picture" className="py-3 px-4 rounded-lg border-0 text-base bg-[#2e2e40] text-white placeholder-[#aaa]" name='profilepic' onChange={(e) => setProfilePic(e.target.files[0])}/>
          
          <button type="submit" className="bg-[#00f5c3] text-[#0f0f1a] py-3 px-4 rounded-lg text-base font-bold cursor-pointer transition-colors duration-300 ease-in-out hover:text-[#00c9a7]">Sign Up</button>
        </form>
        <p className="mt-6 text-[0.95rem] text-[#aaa]">
          Already have an account? <a href="#" className="text-[#00f5c3] no-underline hover:underline">Sign In</a>
        </p>
      </div>
    </div>
  );
};

export default SignupPage;
