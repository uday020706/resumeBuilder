"use client";
import React from "react";
import { useFormContext, useFieldArray } from "react-hook-form";
import { Layers, Plus, Trash2 } from "lucide-react";

export default function AdditionalSectionsForm() {
  const { control, register } = useFormContext();

  // Projects
  const {
    fields: projectFields,
    append: appendProject,
    remove: removeProject,
  } = useFieldArray({ control, name: "projects" });

  // Certifications
  const {
    fields: certFields,
    append: appendCert,
    remove: removeCert,
  } = useFieldArray({ control, name: "certifications" });

  // Languages
  const {
    fields: langFields,
    append: appendLang,
    remove: removeLang,
  } = useFieldArray({ control, name: "languages" });

  return (
    <div className="max-w-4xl mx-auto space-y-6">

      {/* HEADER */}
      <div className=" bg-white p-6 rounded-2xl shadow-sm border">
        <div className="flex flex-col justify-center items-center gap-3 mb-2">
          <Layers className="w-9 h-9 text-blue-600" />
          <div className="flex flex-col justify-center items-center">
            <h2 className="text-xl font-semibold ">Additional Sections</h2>
            <p className="text-gray-500 text-sm mt-3">
              Projects, certifications, and languages
            </p>
          </div>
        </div>
      </div>


      {/* Projects Section */}
      <div className="border rounded-xl p-4 space-y-4 bg-gray-50">
        <h2 className="text-lg font-semibold">Projects</h2>
        {projectFields.map((field, index) => (
          <div key={field.id} className="flex gap-3 items-start">
            <input
              type="text"
              placeholder="Project Title"
              {...register(`projects.${index}.title`)}
              className="flex-1 border rounded-md px-3 py-2"
            />
            <input
              type="text"
              placeholder="Project Description"
              {...register(`projects.${index}.description`)}
              className="flex-1 border rounded-md px-3 py-2"
            />
            <button
              type="button"
              onClick={() => removeProject(index)}
              className="p-2 text-red-500 hover:text-red-700"
            >
              <Trash2 />
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => appendProject({ title: "", description: "" })}
          className="flex items-center gap-2 text-blue-500 hover:text-blue-700"
        >
          <Plus /> Add Project
        </button>
      </div>

      {/* Certifications Section */}
      <div className=" border rounded-xl p-4 space-y-4 bg-gray-50">
        <h2 className="text-lg font-semibold">Certifications</h2>
        {certFields.map((field, index) => (
          <div key={field.id} className="flex gap-3 items-start">
            <input
              type="text"
              placeholder="Certification Name"
              {...register(`certifications.${index}.name`)}
              className="flex-1 border rounded-md px-3 py-2"
            />
            <input
              type="text"
              placeholder="Issuer"
              {...register(`certifications.${index}.issuer`)}
              className="flex-1 border rounded-md px-3 py-2"
            />
            <button
              type="button"
              onClick={() => removeCert(index)}
              className="p-2 text-red-500 hover:text-red-700"
            >
              <Trash2 />
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => appendCert({ name: "", issuer: "" })}
          className="flex items-center gap-2 text-blue-500 hover:text-blue-700"
        >
          <Plus /> Add Certification
        </button>
      </div>

      {/* Languages Section */}
      <div className="border rounded-xl p-4 space-y-4 bg-gray-50">
        <h2 className="text-lg font-semibold">Languages</h2>
        {langFields.map((field, index) => (
          <div key={field.id} className="flex gap-3 items-start">
            <input
              type="text"
              placeholder="Language"
              {...register(`languages.${index}.name`)}
              className="flex-1 border rounded-md px-3 py-2"
            />
            <select
              {...register(`languages.${index}.level`)}
              className="border rounded-md px-3 py-2"
            >
              <option value="">Select Level</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
              <option value="Native">Native</option>
            </select>
            <button
              type="button"
              onClick={() => removeLang(index)}
              className="p-2 text-red-500 hover:text-red-700"
            >
              <Trash2 />
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => appendLang({ name: "", level: "" })}
          className="flex items-center gap-2 text-blue-500 hover:text-blue-700"
        >
          <Plus /> Add Language
        </button>
      </div>
    </div>
  );
}
