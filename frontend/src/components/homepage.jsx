import React from 'react';
import heroImage from '../assets/animated-todo.gif'; // Add a good animated gif in this path
import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <div className="bg-[#0f0f1a] text-[#f0f0f0] min-h-screen font-sans p-0 m-0 ">
      {/* Header */}
      <header className='flex justify-between items-center p-4 px-8 bg-[#1a1a2e] shadow-lg'>
        <div className="text-xl text-[#00f5c3] font-bold">📝 MyToDo</div>
        <Link to={"./signin"}>
            <button className="bg-transparent border border-[#00f5c3]  text-[#00f5c3]  py-2 px-4 rounded-[6px] cursor-pointer transition-all duration-300 ease-in-out hover:bg-[#00f5c3] hover:text-[#0f0f1a]">Sign In</button>
        </Link>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between py-16 px-8 gap-8">
        <div className="flex-1">
          <h1 className="text-5xl mb-4 text-white font-bold">Organize Your Day, Effortlessly</h1>
          <p className="text-xl mb-8 text-[#cfcfcf] max-w-[500px]">
            Boost your productivity with our beautifully simple yet powerful to-do manager.
          </p>
          <Link to={'/signup'}>
            <button className="bg-[#00f5c3] text-[#0f0f1a] py-3 px-6 rounded-[8px] text-base font-bold cursor-pointer transition-colors duration-300 ease-in-out hover:bg-[#32b8a2]">Get Started</button>
          </Link>
        </div>
        <div className="">
          <img src={heroImage} alt="ToDo App Hero" className="flex-1 flex justify-center rounded-xl" />
        </div>
      </section>
    </div>
  );
};

export default HomePage;
