import React, { useState } from "react";

const faqs = [
   {
      question: "What is Netflix?",
      answer:
         "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries and more – on thousands of internet-connected devices.",
   },
   {
      question: "How much does Netflix cost?",
      answer:
         "Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from ₹149 to ₹649 a month. No extra costs, no contracts.",
   },
   {
      question: "Where can I watch?",
      answer:
         "Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web from your personal computer or on any internet-connected device.",
   },
   {
      question: "How do I cancel?",
      answer:
         "Netflix is flexible. There are no annoying contracts and no commitments. You can easily cancel your account online in two clicks.",
   },
   {
      question: "What Can I Watch On Netflix?",
      answer:
         "Netflix has an extensive library of feature films, documentaries, TV shows, anime, award-winning Netflix originals, and more. Watch as much as you want, anytime you want.",
   },
   {
      question: "Is Nexflix Good For Kids?",
      answer:
         "The Netflix Kids experience is included in your membership to give parents control while kids enjoy family-friendly TV shows and movies in their own space. Kids profiles come with PIN-protected parental controls that let you restrict the maturity rating of content kids can watch and block specific titles you don’t want kids to see.",
   },
];

const FAQSection = () => {
   const [openIndex, setOpenIndex] = useState(null);

   const toggleFAQ = (index) => {
      setOpenIndex(openIndex === index ? null : index);
   };

   return (
      <div className="bg-black text-white py-12">
         <div className="container mx-auto px-4 max-w-7xl">
            <h3 className="text-3xl font-bold mb-8 text-center">
               Frequently Asked Questions
            </h3>

            <div className="space-y-4">
               {faqs.map((faq, index) => (
                  <div
                     key={index}
                     className="bg-[#2d2d2d] hover:bg-[#3a3a3a] transition-colors duration-200"
                  >
                     <button
                        onClick={() => toggleFAQ(index)}
                        className="w-full flex justify-between items-center p-5 text-left font-medium text-lg"
                     >
                        {faq.question}
                        <span className="text-2xl">
                           {openIndex === index ? "✕" : "+"}
                        </span>
                     </button>

                     {openIndex === index && (
                        <div className="px-5 pb-5 text-gray-300 border-t border-gray-700">
                           {faq.answer}
                        </div>
                     )}
                  </div>
               ))}
            </div>
            <button className="bg-red-500 px-12 py-3 text-white rounded mt-14 text-2xl">Finish Sign Up</button>
         </div>
      </div>
   );
};

export default FAQSection;
