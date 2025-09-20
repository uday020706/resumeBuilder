"use client"
import React, { useState } from 'react'
import { useFieldArray, useFormContext } from 'react-hook-form'
import { Briefcase, Building2, Trash2, UserCircle, Calendar, Plus } from "lucide-react";
import Deletebtn from '../Deletebtn';

export default function ExperienceForm() {
    const { control, register } = useFormContext()
    const { fields, append, remove } = useFieldArray({
        control, name: "experience",
    })

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [deleteIndex, setDeleteIndex] = useState(null);


    return (
        <div className="max-w-4xl mx-auto space-y-6">

      {/* HEADER */}
      <div className=" bg-white p-6 rounded-2xl shadow-sm border">
        <div className="flex flex-col justify-center items-center gap-3 mb-2">
          <Briefcase className="w-9 h-9 text-blue-600" />
          <div className="flex flex-col justify-center items-center">
            <h2 className="text-xl font-semibold ">Work Experience</h2>
            <p className="text-gray-500 text-sm mt-3">
              Your professional work history
            </p>
          </div>
        </div>
      </div>

            {/* Experience List */}
            {fields.map((item, index) => (
                <div
                    key={item.id}
                    className="border rounded-xl p-4 space-y-4 bg-gray-50">
                    <div className='flex justify-between'>


                        <h4 className="font-medium text-gray-700 flex items-center gap-2">
                            <Briefcase className="w-5 h-5 text-gray-500" />
                            Experience {index + 1}
                        </h4>
                        <Deletebtn index={index} fields={fields} remove={remove} />

                    </div>

                    {/* Company & Position */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Company *
                            </label>
                            <div className="relative">
                                <Building2 className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                                <input
                                    type="text"
                                    {...register(`experience.${index}.company`, {
                                        required: true,
                                    })}
                                    placeholder="Company Name"
                                    className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Position *
                            </label>
                            <div className="relative">
                                <UserCircle className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                                <input
                                    type="text"
                                    {...register(`experience.${index}.role`, {
                                        required: true,
                                    })}
                                    placeholder="Job Title"
                                    className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Start & End Date */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Start Date
                            </label>
                            <div className="relative">
                                <Calendar className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                                <input
                                    type="date"
                                    {...register(`experience.${index}.start`)}
                                    className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                End Date
                            </label>
                            <div className="relative">
                                <Calendar className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                                <input
                                    type="date"
                                    {...register(`experience.${index}.end`)}
                                    className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Checkbox */}
                    <div className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            {...register(`experience.${index}.current`)}
                            className="w-4 h-4 rounded border-gray-300"
                        />
                        <span className="text-sm text-gray-600">I currently work here</span>
                    </div>

                    {/* Job Description */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Job Description
                        </label>
                        <textarea
                            {...register(`experience.${index}.description`)}
                            placeholder="Describe your role, responsibilities, and achievements"
                            rows={3}
                            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                    </div>
                </div>
            ))}

            {/* Add Experience Button */}
            <button
                type="button"
                onClick={() =>
                    append({
                        company: "",
                        role: "",
                        start: "",
                        end: "",
                        current: false,
                        description: "",
                    })
                }
                className="flex items-center gap-2 px-4 py-2 border border-blue-500 text-blue-600 rounded-lg hover:bg-blue-50 transition"
            >
                <Plus className="w-5 h-5" />
                Add Experience
            </button>


            {/* Helper Tip Box */}
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-sm text-gray-600">
                💡 Tip: Use action verbs and quantify your achievements with numbers,
                percentages, or dollar amounts.
            </div>



        </div>
    )
}

