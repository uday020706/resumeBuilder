"use client"
import React from "react"
import { useFormContext, useFieldArray } from "react-hook-form"
import { PlusCircle, GraduationCap } from "lucide-react"
import Deletebtn from "../Deletebtn"

export default function EducationForm() {
  // get control + register from global form
  const { control, register } = useFormContext()

  const { fields, append, remove } = useFieldArray({
    control,
    name: "education",
  })

  return (
    <div className="max-w-4xl mx-auto space-y-6">

      {/* HEADER */}
      <div className=" bg-white p-6 rounded-2xl shadow-sm border">
        <div className="flex flex-col justify-center items-center gap-3 mb-2">
          <GraduationCap className="w-9 h-9 text-blue-600" />
         <div className="flex flex-col justify-center items-center">
            <h2 className="text-xl font-semibold ">Education</h2>
            <p className="text-gray-500 text-sm mt-3">
              Academic background and qualifications
            </p>
          </div>
        </div>
      </div>

      {/* EDUCATION LIST */}
      <div className="space-y-6">
        {fields.map((field, index) => (
          <div
            key={field.id}
            className="border rounded-xl p-5 shadow-sm relative"
          >
            <div className="flex justify-between items-center mb-4">
              <h4 className="font-medium text-gray-800">
                Education {index + 1}
              </h4>
              <Deletebtn index={index} fields={fields} remove={remove} />
            </div>

            {/* SCHOOL & DEGREE */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  School / University
                </label>
                <input
                  {...register(`education.${index}.school`)}
                  placeholder="University name"
                  className="w-full mt-1 p-2 border rounded-lg focus:ring focus:ring-blue-300"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Degree
                </label>
                <input
                  {...register(`education.${index}.degree`)}
                  placeholder="Bachelor, Master, etc."
                  className="w-full mt-1 p-2 border rounded-lg focus:ring focus:ring-blue-300"
                />
              </div>
            </div>

            {/* FIELD & GPA */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Field of Study
                </label>
                <input
                  {...register(`education.${index}.fieldOfStudy`)}
                  placeholder="Computer Science, Business, etc."
                  className="w-full mt-1 p-2 border rounded-lg focus:ring focus:ring-blue-300"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  GPA (Optional)
                </label>
                <input
                  {...register(`education.${index}.gpa`)}
                  placeholder="e.g. 3.8"
                  className="w-full mt-1 p-2 border rounded-lg focus:ring focus:ring-blue-300"
                />
              </div>
            </div>

            {/* DATES */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Start Date
                </label>
                <input
                  type="date"
                  {...register(`education.${index}.startDate`)}
                  className="w-full mt-1 p-2 border rounded-lg focus:ring focus:ring-blue-300"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  End Date
                </label>
                <input
                  type="date"
                  {...register(`education.${index}.endDate`)}
                  className="w-full mt-1 p-2 border rounded-lg focus:ring focus:ring-blue-300"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ADD EDUCATION */}
      <button
        type="button"
        onClick={() =>
          append({
            school: "",
            degree: "",
            fieldOfStudy: "",
            gpa: "",
            startDate: "",
            endDate: "",
          })
        }
        className="flex items-center gap-2 px-4 py-2 text-blue-600 border border-blue-500 rounded-lg hover:bg-blue-50 transition"
      >
        <PlusCircle className="w-5 h-5" />
        Add Education
      </button>
    </div>
  )
}
