"use client"
import React from 'react'
import { useFormContext } from 'react-hook-form'
import { LinkIcon, GitFork, Globe, User, Mail, Phone, MapPinIcon } from "lucide-react";

export default function PersonalForm() {
    const { register, formState: { errors } } = useFormContext()

    return (
        <div className="max-w-4xl mx-auto space-y-6">

            {/* HEADER */}
            <div className=" bg-white p-6 rounded-2xl shadow-sm border">
                <div className="flex flex-col justify-center items-center gap-3 mb-2">
                    <User className="w-9 h-9 text-blue-600" />
                    <div className="flex flex-col justify-center items-center">
                        <h2 className="text-xl font-semibold ">Personal Information</h2>
                        <p className="text-gray-500 text-sm mt-3">
                            Basic contact details and professional summary
                        </p>
                    </div>
                </div>
            </div>
{/* className="border rounded-xl p-4 space-y-4 bg-gray-50" */}
            <div className="border rounded-xl p-4 space-y-4 bg-gray-50 grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* NAME  */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Full Name
                    </label>
                    <div className='relative'>
                        <User className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            {...register("personal.name", { required: "Name is required" })}
                            placeholder="Full Name"
                            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                    </div>
                    {errors.personal?.name && (
                        <p className="text-sm text-red-500 mt-1">{errors.personal.name.message}</p>
                    )}
                </div>

                {/* EMAIL  */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email Address
                    </label>
                    <div className="relative">
                        <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                        <input
                            type="email"
                            {...register("personal.email", { required: "Email is required" })}
                            placeholder="name@example.com"
                            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                    </div>
                    {errors.personal?.email && (
                        <p className="text-sm text-red-500 mt-1">
                            {errors.personal.email.message}
                        </p>
                    )}
                </div>

                {/* Phone */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Phone Number
                    </label>
                    <div className="relative">
                        <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                        <input
                            type="tel"
                            {...register("personal.phone", {
                                required: "Phone is required",
                            })}
                            placeholder="+91 99999 99999"
                            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                    </div>
                    {errors.personal?.phone && (
                        <p className="text-sm text-red-500 mt-1">
                            {errors.personal.phone.message}
                        </p>
                    )}
                </div>


                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        GitHub
                    </label>
                    <div className="relative">
                        <GitFork className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                        <input
                            type="url"
                            {...register("personal.github")}
                            placeholder="https://github.com/in/yourprofile"
                            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        LinkedIn Profile
                    </label>
                    <div className="relative">
                        <LinkIcon className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                        <input
                            type="url"
                            {...register("personal.linkedin")}
                            placeholder="https://linkedin.com/in/yourprofile"
                            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Website / Portfolio
                    </label>
                    <div className="relative">
                        <Globe className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                        <input
                            type="url"
                            {...register("personal.website")}
                            placeholder="https://www.xyz.com"
                            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                    </div>
                </div>

                <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Address
                    </label>
                    <div className='relative'>
                        <MapPinIcon className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            {...register("personal.address", { required: "Address is required" })}
                            placeholder="City, State, Country"
                            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                    </div>
                    {errors.personal?.name && (
                        <p className="text-sm text-red-500 mt-1">{errors.personal.address.message}</p>
                    )}
                </div>

                <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Professional Summary
                    </label>
                    <textarea
                        {...register(`personal.summary`, {
                            required: "Summary is required",
                        })}
                        placeholder="Write a compelling 2-3 sentence summary highlighting your experience, key skills, and career objectives. This is your elevator pitch to potential employers."
                        rows={3}
                        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                </div>
                {errors.personal?.name && (
                    <p className="text-sm text-red-500 mt-1">{errors.personal.summary.message}</p>
                )}

            </div>
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-sm text-gray-600">
                💡 Tip: Use a professional email and ensure your phone number is active.
            </div>

        </div>
    )
}
