"use client"
import React from 'react'


const Sidebar = ({ steps, currentStep, setStep}) => {
  return (
   <aside className='w-70 h-fit bg-white border-r shadow-sm p-4 rounded-xl '>


        <h2 className='text-xl font-semibold text-gray-600 mb-4 '>Steps</h2>
        <ul className='space-y-2'>
            {steps.map((step, index) => {
                const Icon= step.icon;
                const isActive = index === currentStep;
                return (
                    <li key={index} onClick={() => setStep(index)} className={`flex items-center gap-3 mb-3 px-3 py-3 rounded-lg cursor-pointer border  ${
                  isActive
                    ? "bg-blue-500 text-white shadow-md"
                    : "text-gray-600 hover:bg-gray-100"
                }`}>
                        <Icon className='w-5 h-5'/>
                        <span className='text-sm'>{step.label}</span>
                    </li>
                )
            })}
        </ul>
    </aside>
  )
}

export default Sidebar
