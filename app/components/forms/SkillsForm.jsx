"use client"
import React, { useState } from "react"
import { useFormContext, useFieldArray } from "react-hook-form"
import { PlusCircle, X, Zap, Code, Users, Lightbulb } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"

export default function SkillsForm() {
  const { control } = useFormContext()

  // RHF manages skills as an array
  const { fields, append, remove } = useFieldArray({
    control,
    name: "skills",
  })

  const [skillInput, setSkillInput] = useState("")

  const addSkill = () => {
    if (skillInput.trim() && !fields.find(f => f.value === skillInput.trim())) {
      append({ value: skillInput.trim() })
      setSkillInput("")
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault()
      addSkill()
    }
  }

  const quickSkills = [
    "JavaScript", "Python", "React", "Node.js", "SQL", "AWS",
    "Project Management", "Leadership", "Communication",
    "Adobe Photoshop", "Microsoft Excel", "Data Analysis"
  ]

  const addQuickSkill = (skill) => {
    if (!fields.find(f => f.value === skill)) {
      append({ value: skill })
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
    <div className=" bg-white p-6 rounded-2xl shadow-sm border">
                   <div className="flex flex-col justify-center items-center gap-3 mb-2">
                     <Zap className="w-9 h-9 text-blue-600" />
                     <div className="flex flex-col justify-center items-center">
                       <h2 className="text-xl font-semibold">Skills</h2>
                       <p className="text-gray-500 text-sm mt-3">
                        Technical and soft skills
                       </p>
                     </div>
                   </div>
                 </div>

      {/* INPUT + ADD BUTTON */}
      <div className="flex gap-2">
        <input
          type="text"
          value={skillInput}
          onChange={(e) => setSkillInput(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Type a skill and press Enter or click Add"
          className="flex-1 p-2 border rounded-lg focus:ring focus:ring-blue-300"
        />
        <button
          type="button"
          onClick={addSkill}
          className="flex items-center gap-2 px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition"
        >
          <PlusCircle className="w-5 h-5" />
          Add
        </button>
      </div>

      {/* QUICK ADD */}
      <div>
        <p className="text-sm text-gray-600 mb-2">Quick Add Popular Skills</p>
        <div className="flex flex-wrap gap-2">
          {quickSkills.map((skill, index) => (
            <motion.button
              key={skill}
              type="button"
              onClick={() => addQuickSkill(skill)}
              disabled={fields.some(f => f.value === skill)}
              className="px-3 py-1 border rounded-lg text-sm hover:bg-gray-100 disabled:opacity-50"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.05 * index }}
            >
              + {skill}
            </motion.button>
          ))}
        </div>
      </div>

      {/* ADDED SKILLS LIST */}
      {fields.length > 0 && (
        <div>
          <p className="text-sm text-gray-600 mb-2">Your Skills ({fields.length})</p>
          <div className="flex flex-wrap gap-2">
            <AnimatePresence>
              {fields.map((field, index) => (
                <motion.div
                  key={field.id}
                  initial={{ opacity: 0, scale: 0, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0, y: -20 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25, delay: index * 0.05 }}
                >
                  <span className="flex items-center gap-2 bg-blue-100 text-blue-800 px-3 py-1 rounded-lg text-sm border border-blue-200">
                    {field.value}
                    <motion.button
                      type="button"
                      onClick={() => remove(index)}
                      whileHover={{ scale: 1.2, rotate: 90 }}
                      whileTap={{ scale: 0.8 }}
                    >
                      <X className="w-3 h-3" />
                    </motion.button>
                  </span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      )}

      {/* CATEGORY HINTS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t">
        <div className="text-center p-4 bg-blue-50 rounded-lg border">
          <Code className="w-6 h-6 mx-auto mb-2 text-blue-600" />
          <p className="text-sm font-medium text-blue-900">Technical Skills</p>
          <p className="text-xs text-blue-600">Programming, tools, software</p>
        </div>
        <div className="text-center p-4 bg-green-50 rounded-lg border">
          <Users className="w-6 h-6 mx-auto mb-2 text-green-600" />
          <p className="text-sm font-medium text-green-900">Soft Skills</p>
          <p className="text-xs text-green-600">Communication, leadership</p>
        </div>
        <div className="text-center p-4 bg-amber-50 rounded-lg border">
          <Lightbulb className="w-6 h-6 mx-auto mb-2 text-amber-600" />
          <p className="text-sm font-medium text-amber-900">Domain Knowledge</p>
          <p className="text-xs text-amber-600">Industry expertise</p>
        </div>
      </div>
    </div>
  )
}
