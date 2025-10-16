import React from "react";

const HeroSection = () => {
   return (
      <div className="relative w-full h-[100vh] bg-black">
         <div
            className='absolute inset-0 bg-[url("https://assets.nflxext.com/ffe/siteui/vlv3/258d0f77-2241-4282-b613-8354a7675d1a/web/IN-en-20250721-TRIFECTA-perspective_cadc8408-df6e-4313-a05d-daa9dcac139f_small.jpg")] bg-cover bg-center'
         ></div>

         <div className="absolute inset-0 bg-black/70 mix-blend-multiply"></div>

         <div className="relative z-10">
            <div className="px-5 lg:px-20 py-5">
               <div className="container mx-auto flex justify-between items-center">
                  <div className="logo lg:w-48 w-28">
                     <img
                        src="https://help.nflxext.com/helpcenter/OneTrust/oneTrust_production_2025-07-24/consent/87b6a5c0-0104-4e96-a291-092c11350111/019808e2-d1e7-7c0f-ad43-c485b7d9a221/logos/dd6b162f-1a32-456a-9cfe-897231c7763c/4345ea78-053c-46d2-b11e-09adaef973dc/Netflix_Logo_PMS.png"
                        alt="Netflix Logo"
                        className="w-full h-auto"
                     />
                  </div>

                  <div className="flex items-center gap-3">
                     <select
                        name="language"
                        className="bg-transparent border border-gray-400 text-white px-3 py-1 rounded"
                     >
                        <option value="english" className="text-black">
                           English
                        </option>
                        <option value="hindi" className="text-black">
                           Hindi
                        </option>
                     </select>

                     <button className="bg-red-600 hover:bg-red-700 px-4 text-white py-1.5 rounded font-semibold text-sm">
                        Sign Out
                     </button>
                  </div>
               </div>
            </div>
         </div>

         <div className="relative z-10 container px-6 h-full flex flex-col justify-center mx-auto text-white text-center">
            <h1 className="lg:text-6xl text-4xl font-extrabold lg:max-w-2xl mx-auto lg:leading-[1.2] leading-10">
               Unlimited movies, TV shows and more
            </h1>
            <p className="mt-4 text-xl font-bold">Start at ₹149. Cancel anytime.</p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 mx-auto">
               <button className="bg-red-600 hover:bg-red-700 text-white text-2xl px-10 py-3 rounded font-semibold">
                  Finish Sign Up
               </button>
            </div>
         </div>
      </div>
   );
};

export default HeroSection;
