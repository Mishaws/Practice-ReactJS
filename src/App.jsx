import { useState, useEffect } from 'react';

const response = {
  page: 1,
  results: [
    {
      userId: 1,
      id: 1,
      title: "Mauser C96",
      body: "Modifikasi model C96 untuk proporsi yang lebih baik. Tanpa fungsi peluncur sehingga aman untuk dimainkan.",
      image: "https://makerworld.bblmw.com/makerworld/model/USaf142c5bd1e92f/design/2026-01-13_352dbb12a5fb1.jpg?x-oss-process=image/resize,w_1000/format,webp",
    },
    {
      userId: 1,
      id: 2,
      title: "355ml Pop Can Dispenser",
      body: "Desain integrated printing yang mampu menampung 6 kaleng standar secara otomatis.",
      image: "https://makerworld.bblmw.com/makerworld/model/USb3f3bbfa5e2251/design/2025-06-17_eccc5d304d456.jpg?x-oss-process=image/resize,w_1000/format,webp",
    },
   {
      userId: 1,
      id: 3,
      title: "Genshin Maiden's Moon Spirit - Nuangnorta",
      body: "Dormi cara columbula, O columbula mea, Splendeat fenestra, Adsint somnia flora",
      image: "https://makerworld.bblmw.com/makerworld/model/US74a9204686a896/design/2025-10-11_d3ebc6c9afefa.jpg?x-oss-process=image/resize,w_1000/format,webp",
    },
    {
      userId: 1,
      id: 4,
      title: "Valorant - Champions 2025 Vandal",
      body: "One of my hardwork that I am proud of. I designed this model based on the Vandal skin in Valorant, which is a popular first-person shooter game. I paid great attention to detail and accuracy to ensure that the model closely resembles the in-game weapon. It was a challenging project, but I am satisfied with the final result.",
      image: "https://makerworld.bblmw.com/makerworld/model/US1ee6d36fc9b5da/design/2025-09-19_2572f74500fcd.jpg?x-oss-process=image/resize,w_1000/format,webp",
    },
    {
      userId: 1,
      id: 5,
      title: "Scissors holder for SKÅDIS Pegboard (Single)",
      body: "I make a single version of my original scissors holder",
      image: "https://makerworld.bblmw.com/makerworld/model/US39fc8e1c6259b/design/b2c195c547d1a39c.jpeg?x-oss-process=image/resize,w_1000/format,webp",
    }
  ]
};

function App() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count !== 0 && count % 10 === 0) {
      alert(`localhost:5173 says\n${count} is divisible by 10`);
    }
  }, [count]);

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-12">
      <nav className="flex justify-between items-center bg-gradient-to-r from-purple-700 via-purple-800 to-indigo-900 p-5 text-white shadow-lg">
        <h1 className="text-2xl font-bold tracking-wide">Michael Christian</h1> 
        <ul className="flex gap-6 font-medium text-purple-100">
          <li className="hover:text-white cursor-pointer transition">Home</li>
          <li className="hover:text-white cursor-pointer transition">Profile</li>
          <li className="hover:text-white cursor-pointer transition">Contact</li>
        </ul>
      </nav>

      <main className="p-8 max-w-7xl mx-auto mt-4">
        <section className="mb-16 flex flex-col items-center bg-white p-8 rounded-2xl shadow-sm border border-purple-100">
          <h2 className="text-3xl font-extrabold mb-6 text-gray-800">Counter Demo</h2>
          <div className="text-5xl font-semibold mb-8 text-purple-700">{count}</div>
          <div className="flex gap-4">
            <button onClick={() => setCount(count - 1)} className="bg-purple-100 hover:bg-purple-200 text-purple-900 font-bold w-12 h-12 rounded-xl text-2xl flex items-center justify-center transition shadow-sm">-</button>
            <button onClick={() => setCount(0)} className="bg-purple-100 hover:bg-purple-200 text-purple-900 font-bold px-8 py-2 rounded-xl transition shadow-sm">Reset</button>
            <button onClick={() => setCount(count + 1)} className="bg-purple-100 hover:bg-purple-200 text-purple-900 font-bold w-12 h-12 rounded-xl text-2xl flex items-center justify-center transition shadow-sm">+</button>
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-extrabold mb-6 text-gray-800">Pattern Catalogue</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {response.results.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl shadow-sm hover:shadow-md transition border border-gray-100 overflow-hidden flex flex-col">
                <img src={item.image} alt={item.title} className="w-full h-48 object-cover" />
                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="font-bold text-lg text-gray-900 mb-2 line-clamp-1">{item.title}</h3>
                  <p className="text-gray-500 text-sm flex-grow line-clamp-3">{item.body}</p>

                  <div className="mt-5 bg-white border border-gray-100 p-4 rounded-xl text-gray-500 shadow-sm">
                    <div className="flex items-center justify-between text-xs mb-4 px-1 font-semibold">
                      <span className="flex items-center gap-1"><svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path></svg> 130</span>
                      <span className="flex items-center gap-1"><svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path></svg> 5</span>
                      <span className="flex items-center gap-1"><svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline></svg> 507</span>
                      <span className="flex items-center gap-1"><svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path></svg> 395</span>
                    </div>
                    <button className="w-full bg-green-50 hover:bg-green-100 text-green-700 py-2 rounded-lg transition-colors text-sm font-bold underline underline-offset-4 decoration-1">
                      View its 1 print profile
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;