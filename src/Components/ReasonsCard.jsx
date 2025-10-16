import React from 'react'

const ReasonsCard = () => {

   const reasonsData = [
      {
         title: "Enjoy On Your TV",
         description: "Watch on Smart TVs, Playstation, Xbox, Chromecast, Apple TV, Blu-ray players, and more.",
         img: "https://images.unsplash.com/vector-1752338652911-c80f15d22d44?w=600&auto=format&fit=crop&q=60"
      },
      {
         title: "Download your shows to watch offline",
         description: "Save your favourites easily and always have something to watch.",
         img: "https://images.unsplash.com/vector-1748025039673-ccf530704667?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Njh8fEFycm93fGVufDB8fDB8fHww"
      },
      {
         title: "Watch everywhere",
         description: "Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.",
         img: "https://plus.unsplash.com/premium_vector-1721488479846-1101a48b0613?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8VGVsZXNjb3BlfGVufDB8fDB8fHww"
      },
      {
         title: "Create profiles for kids",
         description: "Send kids on adventures with their favorite characters in a space made just for them — free with your membership.",
         img: "https://plus.unsplash.com/premium_vector-1718370392212-cc9815e7e2c2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzl8fFNtaWxlc3xlbnwwfHwwfHx8MA%3D%3D"
      },
   ];

   return (
      <div>

         <div className="bg-black text-white py-10 lg:px-26">
            <div className="container mx-auto px-4 max-w-7xl">
               <h1 className="text-3xl font-bold mb-8">Main Reasons To Join</h1>
               <div className="grid grid-cols-12 gap-3">
                  {reasonsData.map((reason, idx) => (
                     <div
                        key={idx}
                        className={`bg-gradient-to-r from-[#141414] to-[#1f1f1f] rounded-xl overflow-hidden shadow-lg flex flex-col justify-between min-h-[220px] col-span-12 lg:col-span-3 hover:scale-105 transition-transform duration-300 group`}
                     >
                        <div className="p-6 flex flex-col flex-grow">
                           <h3 className="text-xl font-bold mb-2">{reason.title}</h3>
                           <p className="text-gray-300 text-sm">{reason.description}</p>
                        </div>
                        <div className="flex justify-end items-end">
                           <img
                              src={reason.img}
                              alt={reason.title}
                              className="w-16 h-16 object-cover rounded-lg m-4 mb-4"
                              style={{ boxShadow: '0 6px 24px -8px rgba(0,0,0,0.7)' }}
                           />
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         </div>



      </div>
   )
}

export default ReasonsCard