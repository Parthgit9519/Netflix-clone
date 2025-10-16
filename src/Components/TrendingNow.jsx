import React, { useState } from "react";

const TrendingNow = () => {
   const trendingData = [
      {
         id: 1,
         title: "Wednesday",
         year: "2024",
         ageRating: "TV-14",
         type: "Show",
         genres: ["Comedy", "Mystery", "Fantasy", "Supernatural"],
         description:
            "Smart, sarcastic and a little dead inside, Wednesday Addams investigates twisted mysteries while making new friends — and foes — at Nevermore Academy.",
         img: "https://occ-0-4344-3646.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABe_304EcJbpttONSbGl3zfaTdWPswLGgXu18_eyjmzqIyCp5mjb653PD1OizkOWQvgCOq3lAFENWMpc2MU9vDtJ14UpjxmQwgI6MPy4MbeArI6_RkdiWNj9Ocb2gtWYf1nMk.jpg?r=2b8",
      },
      {
         id: 2,
         title: "The Great Indian Kapil Show",
         year: "2025",
         ageRating: "U/A 13+",
         type: "Talk Show",
         genres: ["Comedy", "Variety", "Indian"],
         description:
            "Comedian Kapil Sharma hosts his signature talk-variety show filled with celebrity guests, skits and laughter.",
         img: "https://occ-0-4344-3646.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABVfyqNB8OCstYumnNMbRyXue7RSK5zEdfHNlpbcv6HYmb3xY5XaGdqP_fOLFd6LEqoRc38QJdKoCx7Cz4qJcC6x1xTTDiDMJ2oBIdFE1CwmfmZR47uCuBY8HjEF64U1uIv-N.jpg?r=79f",
      },
      {
         id: 3,
         title: "Mandala Murders",
         year: "2025",
         ageRating: "U/A 16+",
         type: "Show",
         genres: ["Crime", "Thriller"],
         description:
            "A bloody heist gone wrong leads to a tangled web of betrayal and murder — investigators must unravel Mandala’s deepest secrets.",
         img: "https://occ-0-4344-3646.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABSBGJoQ0k2B9-eb4IAfopMoQlulqXfsG5r2G0nM9CTAyEf5oWYOQ1GB9iAQ0exY95P6m9a3JuzTwiVTC_OfouvikM374cD5inVAKuLfUC994jSnXVThyUwsD6Wkv_NMDVVrh.jpg?r=fb9",
      },
      {
         id: 4,
         title: "Squid Game",
         year: "2021",
         ageRating: "U/A 18+",
         type: "Show",
         genres: ["Thriller", "Drama", "Suspense"],
         description:
            "Hundreds of cash-strapped contestants accept an invitation to compete in children's games for a tempting prize — but the stakes are deadly.",
         img: "https://occ-0-4344-3646.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABWkuR9Omz-i41J-ZzkYzakNE-dgt24J_wYCy7ztgDj_T4ow2j3NR9N-5DHErh44KQdhlit7ZxbcuKTdf-wDhylDkiHAliMEvvYKn1Zegj0QDaSSDTZLh9i1eT7LLnYJYEM-8.jpg?r=d58",
      },
      {
         id: 5,
         title: "The Raid 2",
         year: "2025",
         ageRating: "A",
         type: "Movie",
         genres: ["Action", "Crime", "Thriller"],
         description:
            "After fighting his way out of a building filled with gangsters, rookie Jakarta cop Rama goes undercover to expose corruption and uncover powerful crime syndicates.",
         img: "https://occ-0-4344-3646.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABfFtVomySmWZjnajlsHTWSuIuwwStQYCK_eFJr_-mQkAYznso1cqfJsU89LMd7291yujGwmngMt-BF47YOB1AsXk4qjSuhOgKAg.jpg?r=30d",
      },
      {
         id: 6,
         title: "Jaat",
         year: "2025",
         ageRating: "U/A 16+",
         type: "Movie",
         genres: ["Action", "Crime", "Thriller"],
         description:
            "A mysterious stranger journeys to a remote town controlled by a callous crime lord, with one violent mission — restoring justice to its people.",
         img: "https://occ-0-4344-3646.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABZJsR730NpW_Pdl6RpVC6AroE9NXqXx3x19oIuKvuOi9nOmPt4-b1iY-QTxSZr1cWAo__ZebQpttlyVSg1sHDPpwnClLFujrvyo.jpg?r=a2d",
      },
      {
         id: 7,
         title: "Aap Jaisa Koi",
         year: "2025",
         ageRating: "TV-14",
         type: "Movie",
         genres: ["Romantic Comedy-Drama", "Drama", "Romance"],
         description:
            "Shrirenu lives by tradition. Madhu lives unapologetically. When their paths cross, a tender romance unfolds — awkward, sweet but shadowed by patriarchy.",
         img: "https://occ-0-4344-3646.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABVXQeKTJhdgQOZejYshWhkPYpgAehyN1yVJf_SfOyF11TryO8hpHi_UfAK6S8eB3KB-MtzUGqmd8l1XXANGXK2pyE8vqyHp0BEQ14qVPZKm8zbxDnBxX893bFb-K6KXJAy_G.jpg?r=061",
      },
      {
         id: 8,
         title: "The Hit: The Third Case",
         year: "2025",
         ageRating: "U/A 18+",
         type: "Movie",
         genres: ["Thriller", "Crime", "Drama"],
         description:
            "A relentless cop, Arjun Sarkar, pushes the limits of law and morality as he races to stop a chilling murder spree in this high-octane crime thriller.",
         img: "https://occ-0-4344-3646.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABYy9WStcY5850HxsV17OoybnNo2uBA5GrvqoVU_MJC95aR6P_aedkEeklESWoAFKOAjNb8DqaXzOTfMg7kv1Dc5iEysfltghpn0.jpg?r=be0",
      },
      {
         id: 9,
         title: "Chhaava",
         year: "2025",
         ageRating: "UA 16+",
         type: "Movie",
         genres: ["Historical", "Action", "Drama"],
         description:
            "Based on the life of Chhatrapati Sambhaji Maharaj—the valiant son of Shivaji—Chhaava chronicles his heroic resistance against the Mughal Empire in a grand, emotionally charged historical action epic.",
         img: "https://occ-0-4344-3646.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABZb_0XI78-JEeamd1LRdXftUjX-mjfmALqqrJPPRiC0DlARvHZxalEQ_k_9rThWOxlZYKdz4yLbj8WXHS8IImRsFLNwIwSEnXZs.jpg?r=f57",
      },
      {
         id: 10,
         title: "Sex Life",
         year: "1998–2025",
         ageRating: "U/A All",
         type: "Show",
         genres: ["Romance", "Detective", "Drama"],
         description:
            "A woman's daring sexual past collides with her married-with-kids present when the bad-boy ex she can't stop fantasizing about crashes back into her life.",
         img: "https://occ-0-4344-3646.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABcb5ABbx1gH4BLEkWxusjAjA6ByDoBM_eBo4mW52un7TVXFQnok22nBCE3dtwxmSRK_0Cy5ua5aVQxZCvBYs2iGwhBVoLuP8oLvrI2Dyq3BIm2xNUJmdUsYTGtBahuqXkzJp.jpg?r=967",
      },
   ];


   const [selected, setSelected] = useState(null);

   return (
      <div className="bg-black text-white py-10">
         <div className="container mx-auto px-4 max-w-7xl">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">Trending Now</h2>

            {/* Movie Posters */}
            <div className="flex space-x-6 overflow-x-auto scrollbar-hide scroll-smooth snap-x snap-mandatory">
               {trendingData.map((item) => (
                  <div
                     key={item.id}
                     onClick={() => setSelected(item)}
                     className="relative flex-shrink-0 w-40 sm:w-52 md:w-64 rounded-lg overflow-hidden snap-start group cursor-pointer hover:scale-110 transition-transform duration-300"
                  >
                     <img
                        src={item.img}
                        alt={item.title}
                        className="w-full h-full object-cover"
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition duration-300" />
                  </div>
               ))}
            </div>
         </div>

         {selected && (
            <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
               <div className="bg-[#141414] max-w-2xl w-full rounded-lg overflow-hidden shadow-lg relative">
                  <button
                     onClick={() => setSelected(null)}
                     className="absolute top-3 right-3 text-white text-2xl hover:text-red-500"
                  >
                     &times;
                  </button>

                  <div className="w-full h-full overflow-hidden">
                     <img
                        src={selected.img}
                        alt={selected.title}
                        className="w-full h-[50vh] object-contain"
                     />
                  </div>

                  <div className="p-5 space-y-3">
                     <div className="flex flex-wrap items-center gap-2 text-sm text-gray-300">
                        <span>{selected.year}</span>
                        <span className="border px-1 border-gray-500 rounded">
                           {selected.ageRating}
                        </span>
                        <span>{selected.type}</span>
                        <span>• {selected.genres.join(", ")}</span>
                     </div>

                     <h3 className="text-2xl font-bold">{selected.title}</h3>

                     <p className="text-gray-300 text-sm">{selected.description}</p>

                     <div className="flex gap-3 pt-3">
                        <button className="bg-white text-black px-5 py-2 rounded font-semibold hover:bg-gray-200">
                           ▶ Play
                        </button>
                        <button className="bg-gray-700 text-white px-5 py-2 rounded font-semibold hover:bg-gray-600">
                           + My List
                        </button>
                     </div>
                  </div>
               </div>
            </div>
         )}
      </div>
   );
};

export default TrendingNow;
