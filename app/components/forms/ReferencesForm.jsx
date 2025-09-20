"use client";
import React from "react";
import { useFormContext, useFieldArray } from "react-hook-form";
import { User, Plus, Trash2 } from "lucide-react";
import Deletebtn from "../Deletebtn";

export default function ReferencesForm() {
    const { control, register } = useFormContext();

    const { fields, append, remove } = useFieldArray({
        control,
        name: "references",
    });

    return (
        <div className="max-w-4xl mx-auto space-y-6">

            {/* HEADER */}
           <div className=" bg-white p-6 rounded-2xl shadow-sm border">
                   <div className="flex flex-col justify-center items-center gap-3 mb-2">
                     <User className="w-9 h-9 text-blue-600" />
                     <div className="flex flex-col justify-center items-center">
                       <h2 className="text-xl font-semibold ">References</h2>
                       <p className="text-gray-500 text-sm mt-3">
                        Professional references
                       </p>
                     </div>
                   </div>
                 </div>

            {fields.map((field, index) => (

                <div key={field.id} className="border rounded-xl p-4 space-y-4 bg-gray-50">
                    <div className="flex justify-between">
                        <h4 className="font-medium text-gray-800">
                            Reference {index + 1}
                        </h4>
                        <Deletebtn index={index} fields={fields} remove={remove} />
                    </div>
                    <div className="flex flex-col md:flex-row gap-3">

                        <input
                            placeholder="Name"
                            {...register(`references.${index}.name`)}
                            className="flex-1 border rounded-md px-3 py-2"
                        />
                        <input
                            placeholder="Title/Position"
                            {...register(`references.${index}.title`)}
                            className="flex-1 border rounded-md px-3 py-2"
                        />
                    </div>
                    <div className="flex flex-col md:flex-row gap-3">
                        <input
                            placeholder="Company"
                            {...register(`references.${index}.company`)}
                            className="flex-1 border rounded-md px-3 py-2"
                        />
                        <input
                            placeholder="Phone"
                            {...register(`references.${index}.phone`)}
                            className="flex-1 border rounded-md px-3 py-2"
                        />
                        <input
                            placeholder="Email"
                            {...register(`references.${index}.email`)}
                            className="flex-1 border rounded-md px-3 py-2"
                        />
                    </div>
                </div>
            ))}

            <button
                type="button"
                onClick={() =>
                    append({ name: "", title: "", company: "", phone: "", email: "" })
                }
                className="flex items-center gap-2 text-blue-500 hover:text-blue-700"
            >
                <Plus /> Add Reference
            </button>

            <p className="text-sm text-gray-500 mt-2">
                <strong>Tip:</strong> You can either write "Available upon request" or
                list 2-3 professional references with their contact information.
            </p>
        </div>
    );
}
