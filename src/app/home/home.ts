import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  template: `
    <div class="min-h-screen bg-fixed bg-center bg-cover" style="background-image: url('assets/img/header-img.jpg');">
      <!-- Gradient Fade -->
      <div class="h-32 w-full flex items-center justify-center bg-gradient-to-b from-[rgba(36,36,35,1)] to-[rgba(36,36,35,0.4)]"> 
      </div>
      <!-- Main Content -->

      <div class="relative flex flex-col items-center justify-center w-full h-[650px] bg-[rgba(36,36,35,0.4)]">
        <div class="mt-auto font-roboto tracking-[2px] text-[28px] text-[#E8EDDF] text-shadow-lg/30">MARCI METZGER - THE RIDGE REALTY GROUP</div>
        <div class="font-libre-baskerville tracking-[5px] text-[60px] text-[#E8EDDF] text-shadow-lg/30">PAHRUMP REALTOR</div>
        <button class="mt-3 mb-12 px-10 py-5 bg-[#E8EDDF] tracking-[2px] text-[#242423] text-[16px] font-bold rounded-full hover:bg-[#CFDBD5] transition-colors">
          CALL NOW
        </button>
      </div>

      <div class="relative flex flex-col items-center justify-center w-full h-[750px] bg-[rgb(232,237,223)]">
        <div class="font-libre-baskerville tracking-[2px] text-[40px] text-[rgb(36,36,35)] text-shadow-lg/20 py-10">MARCI METZGER</div>
        <img src="assets/img/realtor.jpg" alt="Realtor Image" class="rounded-full"/>
        <div class="w-2/4 py-10 font-roboto tracking-[1px] text-[16px] text-[rgb(36,36,35)] justify-center text-center ">
          Realtor for 3 decades... "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. 
        </div>
      </div>
    </div>

    <div class="relative flex flex-col items-center justify-center w-full h-[800px] bg-[rgb(36,36,35)]">
      <div class="font-libre-baskerville tracking-[2px] text-[40px] text-[rgb(232,237,223)] text-shadow-lg/20 pb-10">GET IT SOLD</div>
      <div class="flex flex-row space-x-20">
        <a class="block">
          <img
            src="assets/img/done-1.jpg"
            class="h-64 w-full aspect-square object-cover sm:h-80 lg:h-96"
          />

          <h3 class="mt-4 text-[20px] font-bold text-[rgb(232,237,223)]">Top Residential Sales Last 5 Years</h3>

          <p class="mt-2 max-w-sm text-[16px] text-[rgb(207,219,213)] text-justify">
            We helped nearly 90 clients in 2021, and closed 28.5 million in sales! 
            Our team works hard everyday to grow and learn, so that we may continue to excel in our market. 
            Our clients deserve our best, & we want to make sure our best is better every year.
          </p>
        </a>

        <a class="block">
          <img
            src="assets/img/done-2.jpg"
            class="h-64 w-full aspect-square object-cover sm:h-80 lg:h-96"
          />

          <h3 class="mt-4 text-[20px] font-bold text-[rgb(232,237,223)]">Don't Just List it...</h3>

          <p class="mt-2 max-w-sm text-[16px] text-[rgb(207,219,213)] text-justify">
            Get it SOLD! We exhaust every avenue to ensure our listings are at the fingertips of every possible buyer, getting you top dollar for your home.
          </p>
        </a>

        <a class="block">
          <img
            src="assets/img/done-3.jpg"
            class="h-64 w-full aspect-square object-cover object-right sm:h-80 lg:h-96"
          />

          <h3 class="mt-4 text-[20px] font-bold text-[rgb(232,237,223)]">Guide to Buyers</h3>

          <p class="mt-2 max-w-sm text-[16px] text-[rgb(207,219,213)] text-justify">
            Nobody knows the market like we do. Enjoy having a pro at your service. Market analysis, upgrades lists, contractors on speed dial, & more!
          </p>
        </a>
      </div>
    </div>
    
    <section class="relative overflow-hidden">
      <!-- Hero with Search Listings -->
      <div class="relative">
        <div class="absolute inset-0 -z-10 bg-[url('assets/img/search-bg.jpg')] bg-cover bg-center"></div>
        <div class="absolute inset-0 -z-10 bg-black/30"></div>
        <div class="container-p min-h-[70vh] flex flex-col items-center justify-center text-center">
          <div class="text-[40px] text-[rgb(232,237,223)] font-libre-baskerville text-shadow-lg/20">FIND YOUR DREAM HOME</div>

          <!-- Search Listings Box -->
          <div class="mt-12 w-full max-w-5xl bg-[rgba(232,237,223,0.85)] rounded-2xl shadow-xl p-8 text-[rgb(36,36,35)]">
            <h2 class="text-2xl font-semibold text-center text-brand  mb-6 tracking-wide text-shadow-xl">SEARCH LISTINGS</h2>
            <form class="grid gap-6 md:grid-cols-3">
              <!-- Row 1 -->
              <div>
                <label class="block text-sm font-semibold mb-2">Location</label>
                <input type="text" placeholder="Enter city or ZIP" class="w-full rounded-xl border border-[rgba(51,53,51,0.3)] px-4 py-3" />
              </div>
              <div>
                <label class="block text-sm font-semibold mb-2">Type</label>
                <select class="w-full rounded-xl border border-[rgba(51,53,51,0.3)] px-4 py-3">
                  <option>Any</option>
                  <option>House</option>
                  <option>Condo</option>
                  <option>Townhome</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-semibold mb-2">Sort By</label>
                <select class="w-full rounded-xl border border-[rgba(51,53,51,0.3)] px-4 py-3">
                  <option>Newest</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                </select>
              </div>

              <!-- Row 2 -->
              <div>
                <label class="block text-sm font-semibold mb-2">Bedrooms</label>
                <select class="w-full rounded-xl border border-[rgba(51,53,51,0.3)] px-4 py-3">
                  <option>Any Number</option>
                  <option>1+</option>
                  <option>2+</option>
                  <option>3+</option>
                  <option>4+</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-semibold mb-2">Baths</label>
                <select class="w-full rounded-xl border border-[rgba(51,53,51,0.3)] px-4 py-3">
                  <option>Any Number</option>
                  <option>1+</option>
                  <option>2+</option>
                  <option>3+</option>
                </select>
              </div>
              <div class="flex gap-4">
                <div class="flex-1">
                  <label class="block text-sm font-semibold mb-2">Min Price</label>
                  <input type="number" placeholder="$0" class="w-full rounded-xl border border-[rgba(51,53,51,0.3)] px-4 py-3" />
                </div>
                <div class="flex-1">
                  <label class="block text-sm font-semibold mb-2">Max Price</label>
                  <input type="number" placeholder="$1,000,000" class="w-full rounded-xl border border-[rgba(51,53,51,0.3)] px-4 py-3" />
                </div>
              </div>

              <!-- Button Full Row -->
              <div class="md:col-span-3 flex justify-center">
                <button class="my-3 px-40 py-5 bg-[#F5CB5C] tracking-[2px] text-[#242423] text-[16px] font-bold rounded-full hover:bg-[#242423] hover:text-[#F5CB5C] transition-colors">
                  CALL NOW
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>

    <div class="relative flex flex-row items-center justify-center w-full h-[300px] bg-[rgb(36,36,35)] space-x-20">
      <div class="bg-white rounded-full w-[150px] h-[150px] flex items-center justify-center shadow-lg overflow-hidden">
        <img src="assets/img/award-1.png" class="aspect-square object-fit" />
      </div> 
      <div class="bg-white rounded-full w-[150px] h-[150px] flex items-center justify-center shadow-lg overflow-hidden">
        <img src="assets/img/award-2.png" class="aspect-square object-fit" />
      </div>
      <div class="bg-white rounded-full w-[150px] h-[150px] flex items-center justify-center shadow-lg overflow-hidden">
        <img src="assets/img/award-3.jpg" class="aspect-square object-fit" />
      </div>
      <div class="bg-white rounded-full w-[150px] h-[150px] flex items-center justify-center shadow-lg overflow-hidden">
        <img src="assets/img/award-4.jpg" class="h-auto w-auto aspect-square object-fit " />
      </div>
    </div>

    <section id="gallery" class="w-3/4 py-16 items-center mx-auto">
      <div class="font-libre-baskerville tracking-[2px] text-[40px] text-[rgb(36,36,35)] text-shadow-lg/20 py-10">PHOTO GALLERY</div>
      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div class="overflow-hidden rounded-2xl shadow-soft">
          <img src="assets/img/gallery-1.jpg" alt="Gallery 1" class="w-full h-64 object-cover hover:scale-120 transition-transform duration-300" />
        </div>
        <div class="overflow-hidden rounded-2xl shadow-soft">
          <img src="assets/img/gallery-2.jpg" alt="Gallery 2" class="w-full h-64 object-cover hover:scale-120 transition-transform duration-300" />
        </div>
        <div class="overflow-hidden rounded-2xl shadow-soft">
          <img src="assets/img/gallery-3.jpg" alt="Gallery 3" class="w-full h-64 object-cover hover:scale-120 transition-transform duration-300" />
        </div>
        <div class="overflow-hidden rounded-2xl shadow-soft">
          <img src="assets/img/gallery-4.jpg" alt="Gallery 4" class="w-full h-64 object-cover hover:scale-120 transition-transform duration-300" />
        </div>
        <div class="overflow-hidden rounded-2xl shadow-soft">
          <img src="assets/img/gallery-5.jpg" alt="Gallery 5" class="w-full h-64 object-cover hover:scale-120 transition-transform duration-300" />
        </div>
        <div class="overflow-hidden rounded-2xl shadow-soft">
          <img src="assets/img/gallery-6.jpg" alt="Gallery 6" class="w-full h-64 object-cover hover:scale-120 transition-transform duration-300" />
        </div>
      </div>
    </section>

    <div class="relative flex flex-col items-center justify-center w-full h-[750px] bg-[rgb(36,36,35)]">
      <div class="font-libre-baskerville tracking-[2px] text-[40px] text-[rgb(232,237,223)] text-shadow-lg/20 pb-10">OUR SERVICES</div>
      <div class="flex flex-row space-x-20"> 
        
      <a class="group relative block w-[400px] bg-black">
          <img
            alt=""
            src="assets/img/services-1.jpg"
            class="absolute inset-0 h-full w-full object-cover opacity-75 transition-opacity group-hover:opacity-50"
          />

          <div class="relative p-6">
            <p class="text-[24px] font-roboto font-bold tracking-[2px] text-white">Real Estate Done Right</p>

            <div class="mt-32 sm:mt-48 lg:mt-64">
              <div
                class="translate-y-8 transform opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100"
              >
                <p class="text-[16px] text-white">
                  Nervous about your property adventure? Don’t be. Whether you're getting ready to buy or sell your residence, 
                  looking at investment properties, or just curious about the markets, our team ensures you get the best experience possible!
                </p>
              </div>
            </div>
          </div>
        </a>

        <a class="group relative block w-[400px] bg-black">
          <img
            alt=""
            src="assets/img/services-2.jpg"
            class="absolute inset-0 h-full w-full object-cover opacity-75 transition-opacity group-hover:opacity-50"
          />

          <div class="relative p-6">
            <p class="text-[24px] font-roboto font-bold tracking-[2px] text-white">Commercial & Residential</p>

            <div class="mt-32 sm:mt-48 lg:mt-64">
              <div
                class="translate-y-8 transform opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100"
              >
                <p class="text-[16px] text-white">
                  Large or small, condo or mansion, we can find it and get at the price that's right. 
                  Fixer-uppers? Luxury? We can help with all of it! We live, work, and play in this community. 
                  Happy to help you find where to put you hard-earned dollars.
                </p>
              </div>
            </div>
          </div>
        </a>

        <a class="group relative block w-[400px] bg-black">
          <img
            alt=""
            src="assets/img/services-3.jpg"
            class="absolute inset-0 h-full w-full object-cover opacity-75 transition-opacity group-hover:opacity-50"
          />

          <div class="relative p-6">
            <p class="text-[24px] font-roboto font-bold tracking-[2px] text-white">Rely on Expertise</p>

            <div class="mt-32 sm:mt-48 lg:mt-64">
              <div
                class="translate-y-8 transform opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100"
              >
                <p class="text-[16px] text-white">
                  If you have questions about affordability, credit, and loan options, 
                  trust us to connect you with the right people to get the answers you need in a timely fashion. 
                  We make sure you feel confident and educated every step of the way.
                </p>
              </div>
            </div>
          </div>
        </a>
      </div>
    </div>

    <div class="relative flex flex-col items-center justify-center w-full h-[750px] bg-[rgb(232,237,223)]">
      <div class="font-libre-baskerville tracking-[2px] text-[40px] text-[rgb(36,36,35)] text-shadow-lg/20 pb-10">CALL OR VISIT</div>

      <div class="grid w-3/4 md:grid-cols-2 gap-10 px-6 py-12 mx-auto">
        <!-- Left: Contact Form -->
        <div>
          <h2 class="text-[24px] font-semibold mb-6">Send Message</h2>
          <form class="space-y-5">
            <div>
              <label class="block text-[16px] font-medium">Name</label>
              <input type="text" class="w-full border-b border-gray-300 focus:border-black outline-none py-2" />
            </div>

            <div>
              <label class="block text-[16px] font-medium">Email<span class="text-red-500">*</span></label>
              <input type="email" class="w-full border-b border-gray-300 focus:border-black outline-none py-2" />
            </div>

            <div>
              <label class="block text-[16px] font-medium">Message</label>
              <textarea rows="4" class="w-full border-b border-gray-300 focus:border-black outline-none py-2"></textarea>
            </div>

            <button type="submit" class="px-8 py-2 rounded-full bg-[rgb(36,36,35)] text-[rgb(245,203,92)] hover:bg-[rgb(207,219,213)] hover:text-[rgb(36,36,35)] font-semibold">
              SEND
            </button>
          </form>

          <p class="text-xs text-gray-500 mt-4">
            This site is protected by reCAPTCHA and the Google
            <a href="#" class="underline">Privacy Policy</a> and
            <a href="#" class="underline">Terms of Service</a> apply.
          </p>
        </div>

        <!-- Right: Contact Info -->
        <div>
          <a target="_blank"
            class="flex items-center justify-center w-max px-6 py-3 text-[18px] font-bold bg-gray-700 text-white rounded-full hover:bg-gray-800">
            <span class="mr-2">💬</span> Message us on WhatsApp
          </a>

          <div class="mt-6 space-y-4">
            <div>
              <h3 class="text-[18px] font-medium">Marci Metzger - THE RIDGE REALTY GROUP</h3>
              <p class="text-[16px] text-gray-600">
                3190 HW-160, Suite F, Pahrump, Nevada 89048, United States
              </p>
              <p class="text-red-500 mt-1">(206) 919-6886</p>
            </div>

            <div>
              <h3 class="text-[18px] font-medium">Office Hours</h3>
              <p class="text-[16px] text-gray-600">
                Open today <span class="text-orange-500">08:00 am – 07:00 pm</span>
              </p>
              <p class="text-[16px] text-gray-600">Open daily 8:00 am – 7:00 pm</p>
              <p class="text-[16px] text-gray-600 mt-2">
                Appointments outside office hours available upon request. Just call!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div>
      <footer class="bg-black text-white py-8 px-4 sm:px-8 md:px-16 lg:px-32 xl:px-48">
        <div class="flex flex-col items-center">
          <!-- Social Media Icons -->
          <div class="flex justify-center space-x-6 mb-4">
            <!-- Facebook Icon -->
            <a href="#" class="text-white hover:text-gray-400 transition-colors" aria-label="Facebook">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.582-1.333h2.418v-3h-3.418c-2.31 0-3.582 1.056-3.582 3.222v2.778z" />
              </svg>
            </a>
            <!-- Instagram Icon -->
            <a href="#" class="text-white hover:text-gray-400 transition-colors" aria-label="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.772 1.666 4.92 4.918.058 1.266.069 1.646.069 4.854 0 3.204-.012 3.584-.069 4.849-.148 3.253-1.667 4.772-4.92 4.92-1.266.058-1.644.069-4.854.069-3.204 0-3.584-.012-4.849-.069-3.253-.148-4.771-1.667-4.92-4.92-.058-1.265-.069-1.645-.069-4.849 0-3.204.012-3.584.069-4.849.148-3.252 1.667-4.772 4.92-4.919 1.265-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.668.014-4.942.071-4.438.204-6.79 2.571-6.994 6.993-.058 1.27-.07 1.678-.07 4.942s.014 3.668.07 4.942c.204 4.438 2.57 6.79 6.994 6.994 1.27.057 1.678.069 4.942.069s3.668-.012 4.942-.069c4.438-.204 6.79-2.571 6.994-6.994.058-1.27.069-1.678.069-4.942s-.012-3.668-.069-4.942c-.204-4.438-2.571-6.791-6.994-6.994-1.27-.057-1.678-.069-4.942-.069zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.791-4-4s1.791-4 4-4 4 1.791 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.442.646-1.442 1.442s.646 1.442 1.442 1.442 1.442-.646 1.442-1.442-.646-1.442-1.442-1.442z" />
              </svg>
            </a>
            <!-- LinkedIn Icon -->
            <a href="#" class="text-white hover:text-gray-400 transition-colors" aria-label="LinkedIn">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10-10-4.477-10-10 4.477-10 10-10zm2.497 15.688v-5.597c0-2.093-1.12-3.085-2.91-3.085-1.464 0-2.05.794-2.398 1.579h.034v-1.34h-2.316v7.711h2.316v-4.887c0-.258.01-.518.093-.702.227-.514.747-1.047 1.616-1.047 1.155 0 2.035.798 2.035 2.215v4.414h2.316l-.004-.002zM7.5 7.15c.828 0 1.5-.672 1.5-1.5s-.672-1.5-1.5-1.5-1.5.672-1.5 1.5.672 1.5 1.5 1.5zm.022 10.538h-2.327v-7.711h2.327v7.711z" />
              </svg>
            </a>
            <!-- Houzz Icon (placeholder) -->
            <a href="#" class="text-white hover:text-gray-400 transition-colors" aria-label="Houzz">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10-10-4.477-10-10 4.477-10 10-10zm0 18c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8zm-2.5-12.5c.828 0 1.5-.672 1.5-1.5s-.672-1.5-1.5-1.5-1.5.672-1.5 1.5.672 1.5 1.5 1.5zm.022 10.5h-2.327v-7.7h2.327v7.7z" />
              </svg>
            </a>
          </div>

          <!-- Copyright Notice -->
          <p class="text-center text-gray-400 text-xs sm:text-sm mb-2">
            COPYRIGHT © 2023 MARCI METZGER HOMES - ALL RIGHTS RESERVED
          </p>

          <!-- Powered by GoDaddy Section -->
          <div class="flex flex-col items-center">
            <p class="text-gray-500 text-xs mb-1">POWERED BY</p>
            <img src="https://logolook.net/wp-content/uploads/2021/08/GoDaddy-Pro-Logo.svg" alt="GoDaddy Pro" class="h-6 filter brightness-0 invert" />
          </div>
        </div>
      </footer> 
    </div>


    
  `,
  styles: ``
})
export class Home {

}
