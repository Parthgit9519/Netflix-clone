import React from "react";

const Footer = () => {
   return (
      <footer className="bg-black text-gray-400 py-10">
         <div className="container mx-auto px-4 max-w-7xl">
            <h4 className="mb-6 text-sm">
               Questions? Call{" "}
               <a
                  href="tel:000-800-919-1743"
                  className="hover:underline text-gray-300"
               >
                  000-800-919-1743
               </a>
            </h4>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-10 text-sm">
               <ul className="space-y-2">
                  <li className="hover:underline cursor-pointer">FAQ</li>
                  <li className="hover:underline cursor-pointer">Investor Relations</li>
                  <li className="hover:underline cursor-pointer">Privacy</li>
                  <li className="hover:underline cursor-pointer">Speed Test</li>
               </ul>

               <ul className="space-y-2">
                  <li className="hover:underline cursor-pointer">Help Center</li>
                  <li className="hover:underline cursor-pointer">Jobs</li>
                  <li className="hover:underline cursor-pointer">Cookie Preferences</li>
                  <li className="hover:underline cursor-pointer">Legal Notices</li>
               </ul>

               <ul className="space-y-2">
                  <li className="hover:underline cursor-pointer">Account</li>
                  <li className="hover:underline cursor-pointer">Ways to Watch</li>
                  <li className="hover:underline cursor-pointer">Corporate Information</li>
                  <li className="hover:underline cursor-pointer">Only on Netflix</li>
               </ul>

               <ul className="space-y-2">
                  <li className="hover:underline cursor-pointer">Media Center</li>
                  <li className="hover:underline cursor-pointer">Terms of Use</li>
                  <li className="hover:underline cursor-pointer">Contact Us</li>
               </ul>
            </div>

            <div className="mt-8">
               <select
                  className="bg-black border border-gray-600 text-gray-300 px-3 py-2 rounded"
               >
                  <option value="english">English</option>
                  <option value="hindi">हिन्दी</option>
               </select>
            </div>

            <p className="text-xs text-gray-500 mt-4">Netflix India</p>
         </div>
      </footer>
   );
};

export default Footer;
