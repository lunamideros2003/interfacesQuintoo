import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-[#f0f2f5] min-h-screen p-8 flex justify-center items-center font-sans">
      <div className="bg-[#e9eef6] rounded-3xl p-8 max-w-7xl w-full flex lg:flex-row flex-col gap-8">
        <div className="flex-grow flex flex-col gap-8">
          <div className="bg-white rounded-3xl p-6 flex flex-row gap-6 items-center">
            <div className="w-full md:w-2/5 aspect-w-16 aspect-h-9 md:aspect-w-3 md:aspect-h-4 overflow-hidden rounded-2xl flex items-center justify-center bg-[#c8d4e7]">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-2/3 h-2/3 text-gray-400 opacity-75">
                <path d="M12 18V2m0 0a3 3 0 013 3v2a3 3 0 01-3 3v8m0-8a3 3 0 00-3 3v2a3 3 0 003 3m0-8c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4z" />
                <path d="M17 18a5 5 0 00-10 0h10z" />
                <path d="M12 21a2 2 0 100-4 2 2 0 000 4z" />
              </svg>
            </div>
            <div className="flex flex-col gap-4 w-full md:w-3/5">
              <h2 className="text-3xl font-bold leading-tight text-gray-800">
                Green plants are going to <br /> Extinct about 500 times faster <br /> than they should, Study finds
              </h2>
              <p className="text-gray-500 text-sm leading-relaxed">
                If you are the sort of person who just can not keep a plant alive, you are not alone according to a new study published June 10 in the journal Nature...
              </p>
              <div className="flex items-center gap-2 mt-2">
                <div className="w-8 h-8 rounded-full bg-gray-300"></div>
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-gray-800">Alexander Parkinson</span>
                  <span className="text-xs text-gray-400">Jun 20, 2019</span>
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-3xl p-6 flex flex-col items-center">
              <div className="w-full h-48 rounded-3xl overflow-hidden flex items-center justify-center bg-[#c8d4e7]">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-2/3 h-2/3 text-gray-400 opacity-75">
                  <path d="M18 8h1a4 4 0 010 8h-1M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z" />
                  <path d="M7 2a2 2 0 012-2h6a2 2 0 012 2v2H7V2z" />
                </svg>
              </div>
              <div className="mt-4 flex flex-col gap-2 w-full">
                <h3 className="text-xl font-bold text-gray-800">How to make the perfect morning coffee, according to the Science</h3>
                <div className="flex items-center gap-2 mt-2">
                  <div className="w-8 h-8 rounded-full bg-gray-300"></div>
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-gray-800">Tara Gibson</span>
                    <span className="text-xs text-gray-400">Jul 13, 2019</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-6 col-span-1 md:col-span-2 lg:col-span-2">
              <div className="bg-white rounded-2xl p-6 flex flex-col gap-4 h-48">
                <div className="flex items-center gap-4">
                  <input type="text" placeholder="Search for articles" className="flex-grow p-2 rounded-lg bg-[#e9eef6] focus:outline-none text-gray-500" />
                  <button className="p-3 bg-blue-600 text-white rounded-xl">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
                <div className="flex flex-wrap gap-2 text-sm text-gray-400 mt-2">
                  <span className="bg-[#e9eef6] px-3 py-1 rounded-full text-gray-500">#Politics</span>
                  <span className="bg-[#e9eef6] px-3 py-1 rounded-full text-gray-500">#Science</span>
                  <span className="bg-[#e9eef6] px-3 py-1 rounded-full text-gray-500">#Movies</span>
                  <span className="bg-[#e9eef6] px-3 py-1 rounded-full text-gray-500">#Technology</span>
                </div>
              </div>
              <div className="bg-white rounded-3xl p-6 flex flex-col items-center text-center h-80">
                <div className="w-24 h-24 rounded-full overflow-hidden bg-[#e9eef6] flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-20 h-20 text-gray-400 opacity-75">
                    <path fillRule="evenodd" d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.714.894 8.253 8.253 0 01-15.07 0 .75.75 0 01-.714-.894z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="mt-4 flex flex-col">
                  <span className="text-lg font-bold text-gray-800">Alex Morrison</span>
                  <span className="text-sm text-gray-500">Senior Journalist</span>
                </div>
                <div className="flex w-full justify-around mt-4">
                  <div className="flex flex-col items-center">
                    <span className="text-lg font-semibold text-gray-800">34</span>
                    <span className="text-xs text-gray-500">Articles</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-lg font-semibold text-gray-800">980</span>
                    <span className="text-xs text-gray-500">Followers</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-lg font-semibold text-gray-800">8.9</span>
                    <span className="text-xs text-gray-500">Rating</span>
                  </div>
                </div>
                <div className="flex gap-4 mt-6 w-full justify-center">
                  <button className="flex-1 py-2 rounded-xl border border-[#d9e0e8] text-gray-800">Chat</button>
                  <button className="flex-1 py-2 rounded-xl bg-blue-600 text-white">Follow</button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-6 w-full lg:w-72">
          <div className="bg-white rounded-3xl p-6 flex flex-col gap-4">
            <div className="flex items-center gap-3 py-2 px-4 rounded-xl text-gray-500 hover:bg-[#e9eef6] cursor-pointer transition-colors">
              <span className="text-xl">⚪</span>
              <span>Global</span>
            </div>
            <div className="flex items-center gap-3 py-2 px-4 rounded-xl text-gray-500 hover:bg-[#e9eef6] cursor-pointer transition-colors">
              <span className="text-xl">💼</span>
              <span>Business</span>
            </div>
            <div className="flex items-center gap-3 py-2 px-4 rounded-xl text-gray-500 hover:bg-[#e9eef6] cursor-pointer transition-colors">
              <span className="text-xl">▶️</span>
              <span>Entertainment</span>
            </div>
            <div className="flex items-center gap-3 py-2 px-4 rounded-xl bg-blue-100 text-blue-600 font-semibold cursor-pointer">
              <span className="text-xl">⚽</span>
              <span>Sports</span>
            </div>
            <div className="flex items-center gap-3 py-2 px-4 rounded-xl text-gray-500 hover:bg-[#e9eef6] cursor-pointer transition-colors">
              <span className="text-xl">🏥</span>
              <span>Health</span>
            </div>
          </div>
          <div className="bg-white rounded-3xl p-4 flex flex-col gap-4 items-start">
            <div className="w-full aspect-square rounded-2xl overflow-hidden flex items-center justify-center bg-[#c8d4e7]">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-1/2 h-1/2 text-gray-400 opacity-75">
                <path d="M4 22V10a2 2 0 012-2h12a2 2 0 012 2v12m-8-2v-4m-4 4v-4m8 4v-4" />
                <path d="M4 10a1 1 0 01-1-1V5a1 1 0 011-1h16a1 1 0 011 1v4a1 1 0 01-1 1" />
                <path d="M8 8a1 1 0 011-1h6a1 1 0 011 1v2a1 1 0 01-1 1h-6a1 1 0 01-1-1v-2z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold leading-snug text-gray-800">An Inspiring Short Film</h3>
            <div className="flex items-center text-gray-500 text-sm gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              <span>80,989</span>
            </div>
          </div>
          <div className="flex justify-center gap-4">
            <button className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-gray-500">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-gray-500">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
          <div className="bg-white rounded-3xl p-4 flex flex-col justify-center items-start">
            <span className="text-gray-400 font-semibold mb-1">Donald Trump</span>
            <div className="flex items-center gap-2">
              <span className="text-gray-500">USA</span>
              <span className="bg-[#e9eef6] px-2 py-1 rounded-full text-xs text-gray-500">Politics</span>
              <span className="bg-blue-600 text-white px-2 py-1 rounded-full text-xs">2020</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}