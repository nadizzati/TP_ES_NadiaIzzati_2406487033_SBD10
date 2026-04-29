"use client";

import React, { useState, useEffect } from 'react';

const response = {
  page: 1,
  results: [
    {
      userId: 1,
      id: 1,
      title: "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
      body: "quia et suscipit suscipit recusandae consequuntur expedita et cum reprehenderit molestiae ut ut quas totam nostrum rerum est autem sunt rem eveniet architecto",
      image: "https://picsum.photos/500?random=1",
    },
    {
      userId: 1,
      id: 2,
      title: "qui est esse",
      body: "est rerum tempore vitae sequi sint nihil reprehenderit dolor beatae ea dolores neque fugiat blanditiis voluptate porro vel nihil molestiae ut reiciendis qui aperiam non debitis possimus qui neque nisi nulla",
      image: "https://picsum.photos/500?random=2",
    },
    {
      userId: 1,
      id: 3,
      title: "ea molestias quasi exercitationem repellat qui ipsa sit aut",
      body: "et iusto sed quo iure voluptatem occaecati omnis eligendi aut ad voluptatem doloribus vel accusantium quis pariatur molestiae porro eius odio et labore et velit aut",
      image: "https://picsum.photos/500?random=3",
    },
    {
      userId: 1,
      id: 4,
      title: "eum et est occaecati",
      body: "ullam et saepe reiciendis voluptatem adipisci sit amet autem assumenda provident rerum culpa quis hic commodi nesciunt rem tenetur doloremque ipsam iure quis sunt voluptatem rerum illo velit",
      image: "https://picsum.photos/500?random=4",
    },
    {
      userId: 1,
      id: 5,
      title: "nesciunt quas odio",
      body: "repudiandae veniam quaerat sunt sed alias aut fugiat sit autem sed est voluptatem omnis possimus esse voluptatibus quis est aut tenetur dolor neque",
      image: "https://picsum.photos/500?random=5",
    },
  ],
};

const App = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count !== 0 && count % 10 === 0) {
      alert(`${count} is divisible by 10!`);
    }
  }, [count]);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      
      {/* Navbar */}
      <nav className="flex justify-between items-center px-10 py-6 bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-50 sticky top-0 z-50">
        <h1 className="text-2xl font-bold tracking-tight text-gray-800">
          Nadia Izzati
        </h1>
        <ul className="flex gap-8 text-gray-500 font-medium">
          <li><a href="#home" className="hover:text-pink-400 transition-colors">Home</a></li>
          <li><a href="#counter" className="hover:text-pink-400 transition-colors">Counter</a></li>
          <li><a href="#about" className="hover:text-pink-400 transition-colors">About Me</a></li>
          <li><a href="#contact" className="hover:text-pink-400 transition-colors">Contact</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <main id="home" className="flex flex-col items-center justify-center text-center px-6 py-24 bg-white">
        <h2 className="text-5xl font-bold mb-6 text-gray-900">
          Welcome to My React Page
        </h2>
        <p className="max-w-2xl text-lg text-gray-500 mb-12 leading-relaxed">
          Scroll down to explore interactive features including a fun game 
          and beautiful gallery components.
        </p>
        <div className="flex gap-6">
          <button className="bg-[#FBCFE8] text-pink-900 px-10 py-4 rounded-2xl font-bold hover:bg-[#F9A8D4] shadow-sm transition-all active:scale-95">
            Play Game
          </button>
          <button className="bg-[#E9D5FF] text-purple-900 px-10 py-4 rounded-2xl font-bold hover:bg-[#D8B4FE] shadow-sm transition-all active:scale-95">
            Explore Gallery
          </button>
        </div>
      </main>

      {/* Counter Section*/}
      <section id="counter" className="py-20 bg-pink-50 flex flex-col items-center">
        <div className="bg-white p-12 rounded-[40px] shadow-sm border border-pink-100 text-center max-w-sm w-full mx-6">
          <h3 className="text-2xl font-bold mb-8 text-gray-800">Counter Demo</h3>
          
          <div className="text-7xl font-black text-pink-500 mb-10">
            {count}
          </div>

          {/* 3 Buttons: +, -, Reset */}
          <div className="flex justify-center items-center gap-4">
            <button 
              onClick={() => setCount(count - 1)}
              className="bg-gray-100 text-gray-600 w-14 h-14 rounded-2xl text-2xl font-bold hover:bg-gray-200 active:scale-90 transition-all"
            >
              -
            </button>

            <button 
              onClick={() => setCount(0)}
              className="bg-[#E9D5FF] text-purple-900 px-8 py-4 rounded-2xl font-bold hover:bg-[#D8B4FE] active:scale-95 transition-all"
            >
              Reset
            </button>

            <button 
              onClick={() => setCount(count + 1)}
              className="bg-[#FBCFE8] text-pink-900 w-14 h-14 rounded-2xl text-2xl font-bold hover:bg-[#F9A8D4] active:scale-90 transition-all"
            >
              +
            </button>
          </div>
        </div>
      </section>

      {/* Card Section*/}
      <section className="px-10 py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">My Collection</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {response.results.map((item, index) => (
              <div key={item.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-52 object-cover"
                />
                
                <div className="p-8">
                  <h4 className="text-xl font-bold mb-3 capitalize line-clamp-1 text-gray-800">
                    {item.title}
                  </h4>
                  <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 mb-6">
                    {item.body}
                  </p>
                  
                  <button className={`w-full py-3 rounded-xl font-bold transition-all active:scale-95 ${
                    index % 2 === 0 
                    ? 'bg-[#FBCFE8] text-pink-900 hover:bg-[#F9A8D4]' 
                    : 'bg-[#E9D5FF] text-purple-900 hover:bg-[#D8B4FE]'
                  }`}>
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default App;