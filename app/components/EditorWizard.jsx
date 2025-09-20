"use client"
import React from 'react'
import { useState } from "react"
import { useForm, FormProvider, useFormState } from "react-hook-form"
import PersonalForm from "./forms/PersonalForm"
import ExperienceForm from "./forms/ExperienceForm"
import EducationForm from "./forms/EducationForm"
import SkillsForm from './forms/SkillsForm'
import AdditionalSectionsForm from './forms/AdditionalSectionsForm'
import ReferencesForm from './forms/ReferencesForm'
import ResumePreview from "./ResumePreview"
import Sidebar from './Sidebar'
import { supabase } from "../lib/supabaseClient";
import { useRouter } from "next/navigation";
import TemplateOne from '../templates/TemplateOne'
import {
    User,
    Briefcase,
    GraduationCap,
    Wrench,
    Layers,
    Users,
    FileCheck,
} from "lucide-react";

const steps = [
    { label: "Personal Information", icon: User },
    { label: "Work Experience", icon: Briefcase },
    { label: "Education", icon: GraduationCap },
    { label: "Skills", icon: Wrench },
    { label: "Additional Sections", icon: Layers },
    { label: "References", icon: Users },
    { label: "Review & Generate", icon: FileCheck },
];

export default function EditorWizard() {
    
const router = useRouter();
    const methods = useForm({
        defaultValues: {
            personal: { name: "", email: "", phone: "" },
            experience: [{ company: "", role: "", years: "" }],
            education: [{ school: "", degree: "", year: "" }],
            skills: [],
            projects: [{ title: "", description: "" }],
            certifications: [{ name: "", issuer: "" }],
            languages: [{ name: "", level: "" }],
            references: [{ name: "", relation: "", contact: "" }],
        }

    })
    const [step, setstep] = useState(0)
    const [saving, setSaving] = useState(false)

    const nextStep = () => setstep((s) => Math.min(s + 1, steps.length - 1))

    const prevStep = () => setstep((s) => Math.max(s - 1, 0))

    const onSubmit = async (data) => {
        if (step < steps.length - 1) {
            nextStep();
        } else {
            try {
                setSaving(true);
                // Get current user
                const { data: userData } = await supabase.auth.getUser();
                const user = userData.user;
                if (!user) throw new Error("Not authenticated");

                // Save resume to Supabase
                const { data: savedResume, error } = await supabase
                    .from("resumes")
                    .insert([{ user_id: user.id, title: data.personal.name || "Untitled Resume", data }])
                    .select()
                    .single();

                if (error) throw error;

                console.log("Resume saved:", savedResume);
                alert("Resume saved successfully!");
                // Optionally, redirect to dashboard
                router.push("/dashboard");
            } catch (err) {
                console.error("Error saving resume:", err.message);
                alert("Failed to save resume. Please try again.");
            }
            finally {
                setSaving(false);
            }
        }

    };


    return (
        <FormProvider {...methods}>
            <div className="flex min-h-screen">

                <Sidebar steps={steps} currentStep={step} setStep={setstep} />
                <main className="flex-1 p-6 pt-0">
                    <form onSubmit={methods.handleSubmit(onSubmit)} className='p-6 space-y-6'>
                        {/* <h2 className='text-xl font-bold'>{steps[step].label}</h2> */}

                        {step === 0 && <PersonalForm />}
                        {step === 1 && <ExperienceForm />}
                        {step === 2 && <EducationForm />}
                        {step === 3 && <SkillsForm />}
                        {step === 4 && <AdditionalSectionsForm />}
                        {step === 5 && <ReferencesForm />}
                        {step === 6 && <TemplateOne data={methods.getValues()} />}

                        <div className='flex justify-between pt-4'>
                            {step > 0 && (
                                <button type='button' onClick={prevStep} className='px-4 py-2 bg-gray-200 rounded-lg'>
                                    Previous
                                </button>
                            )}

                            {step < steps.length - 1 ? (
                                <button type='submit' className='ml-auto px-4 py-2 bg-blue-600 text-white rounded-lg'>
                                    Next
                                </button>
                            ) : (
                                <button
                                    type="submit"
                                    className="ml-auto px-4 py-2 bg-green-600 text-white rounded-lg"
                                    disabled={saving}
                                >
                                    {saving ? "Saving..." : "Finish"}
                                </button>

                            )}
                        </div>
                    </form>
                </main>
            </div>
        </FormProvider>
    )

}
