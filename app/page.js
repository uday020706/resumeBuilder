"use client"

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

const home = () => {
const handleStartBuilding = () => {
<Link ahref="/dashboard"></Link>
    console.log('Navigating to resume builder...');
  };

 return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-32 w-80 h-80 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>
          <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-indigo-100 rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>
        </div>
        
        <div className="relative container mx-auto px-6 py-20">
          <div className="text-center max-w-4xl mx-auto">
            {/* Main heading */}
            <div className="mb-8">
              <h1 className="text-6xl lg:text-7xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent mb-6 leading-tight">
                Build Your Resume in Minutes
              </h1>
              <div className="h-1 w-24 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full"></div>
            </div>
            
            {/* Subtitle */}
            <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
              Create a professional, ATS-friendly resume with our easy-to-use editor. 
              Stand out from the crowd and land your dream job.
            </p>
            
            {/* CTA Button */}
            <div className="mb-16">
              <button 
                onClick={handleStartBuilding}
                className="group relative inline-flex items-center justify-center px-10 py-4 text-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 ease-in-out"
              >
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-blue-700 to-indigo-700 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                <span className="relative flex items-center">
                  Start Building Now
                  <svg className="ml-2 w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </button>
              
              <p className="text-sm text-gray-500 mt-4">
                ✨ No credit card required • Free to start
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Resume Preview Section */}
      <section className="relative py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Professional Templates Ready to Use
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose from our collection of professionally designed templates that are loved by recruiters
            </p>
          </div>
          
          {/* Enhanced image container */}
          <div className="max-w-4xl mx-auto">
            <div className="relative group">
              {/* Decorative background */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl transform rotate-1 group-hover:rotate-2 transition-transform duration-300"></div>
              
              {/* Main container */}
              <div className="relative bg-white rounded-3xl shadow-2xl p-8 transform group-hover:-translate-y-2 transition-all duration-300">
                <div className="aspect-[4/5] max-w-lg mx-auto relative overflow-hidden rounded-2xl shadow-lg">
                 <Image
                       src="/mainPageImg.png"
                       alt="Dummy Resume"
                       width={400} // adjust as needed
                       height={500} // adjust as needed
                       className="rounded-lg shadow-lg"
                     />
                  
                  {/* Overlay with features */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-6 left-6 right-6 text-white">
                      <h3 className="text-xl font-semibold mb-2">ATS-Optimized Design</h3>
                      <p className="text-sm opacity-90">Designed to pass through Applicant Tracking Systems</p>
                    </div>
                  </div>
                </div>
                
                {/* Feature badges */}
                <div className="flex justify-center mt-8 space-x-4">
                  <div className="flex items-center space-x-2 bg-green-50 text-green-700 px-4 py-2 rounded-full">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm font-medium">ATS-Friendly</span>
                  </div>
                  
                  <div className="flex items-center space-x-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm font-medium">Easy Editor</span>
                  </div>
                  
                  <div className="flex items-center space-x-2 bg-purple-50 text-purple-700 px-4 py-2 rounded-full">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
                    </svg>
                    <span className="text-sm font-medium">Professional</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Section */}
      <section className="relative py-20 bg-gradient-to-r from-blue-600 to-indigo-600">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Create Your Perfect Resume?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of job seekers who have successfully landed their dream jobs
          </p>
          
          <button 
            onClick={handleStartBuilding}
            className="inline-flex items-center justify-center px-10 py-4 text-lg font-semibold text-blue-600 bg-white rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 ease-in-out hover:bg-gray-50"
          >
            Get Started for Free
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
          
          <p className="text-sm text-blue-200 mt-4">
            No spam, unsubscribe at any time
          </p>
        </div>
      </section>
    </div>
  );











  // return (
  //   <section className='text-center py-20'>
  //     <h1 className='text-5xl font-bold mb-6'>Build Your Resume in Minutes</h1>
  //     <p className='text-lg text-gray-600 mb-8'>Create a professional, ATS-friendly resume with our easy editor.</p>
  //     <Link href="/login"><button className='px-6 py-3 bg-blue-600 text-white rounded-lg text-lg hover:bg-blue-700'>Start Building</button></Link>
  //     <div className="border shadmd flex justify-center items-center p-4">
  //   <Image
  //     src="/mainPageImg.png"
  //     alt="Dummy Resume"
  //     width={400} // adjust as needed
  //     height={500} // adjust as needed
  //     className="rounded-lg shadow-lg"
  //   />
  // </div>
  //   </section>
  // )
}

export default home

