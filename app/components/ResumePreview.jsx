"use client";
import React from "react";
import { Download, Eye, Edit, CheckCircle } from "lucide-react";

export default function ResumePreview({ data }) {
    const {
        personal,
        experience,
        education,
        skills,
        projects,
        certifications,
        languages,
        references,
    } = data;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="border rounded-xl p-6 bg-white shadow space-y-4">
                <h2 className="text-xl font-bold flex items-center gap-2 text-green-600">
                    <CheckCircle className="w-6 h-6" />
                    Resume Complete!
                </h2>
                <p className="text-gray-600">
                    Review the summary below and generate your professional resume.
                </p>
            </div>

            {/* Resume Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left Column */}
                <div className="space-y-4">
                    <div className="p-4 bg-gray-50 rounded-lg border">
                        <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold">Personal Information</h4>
                            <span className={`inline-flex items-center gap-1 text-sm rounded px-1 ${personal?.name && personal?.email && personal?.phone
                                ? "text-green-600 border border-green-600"
                                : "text-yellow-500 border border-yellow-500"
                                }`}>
                                {personal?.name && personal?.email && personal?.phone
                                    ? <><CheckCircle className="w-3 h-3" /> Complete</>
                                    : "Pending"
                                }
                            </span>



                        </div>
                        <p className="text-sm text-gray-700">Contact details and professional summary</p>
                    </div>


                    <div className="p-4 bg-gray-50 rounded-lg border">
                        <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold">Work Experience</h4>
                            <span className={`inline-flex items-center gap-1 text-sm rounded px-1 ${experience?.length > 0 && experience.every(exp => exp.company && exp.role && exp.years)
                                ? "text-green-600 border border-green-600"
                                : experience?.length === 0
                                    ? "text-gray-500 border border-gray-300"
                                    : "text-yellow-500 border border-yellow-500"
                                }`}>
                                {experience?.length > 0 && experience.every(exp => exp.company && exp.role && exp.years)
                                    ? <><CheckCircle className="w-3 h-3" /> Complete</>
                                    : experience?.length === 0
                                        ? "Optional"
                                        : "Pending"
                                }
                            </span>

                        </div>
                        <p className="text-sm text-gray-700">Professional work history and achievements</p>
                    </div>


                    <div className="p-4 bg-gray-50 rounded-lg border">
                        <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold">Education</h4>
                            <span className={`inline-flex items-center gap-1 text-sm rounded px-1 ${education?.length > 0 && education.every(edu => edu.school && edu.degree && edu.year)
                                ? "text-green-600 border border-green-600"
                                : education?.length === 0
                                    ? "text-gray-500 border border-gray-300"
                                    : "text-yellow-500 border border-yellow-500"
                                }`}>
                                {education?.length > 0 && education.every(edu => edu.school && edu.degree && edu.year)
                                    ? <><CheckCircle className="w-3 h-3" /> Complete</>
                                    : education?.length === 0
                                        ? "Optional"
                                        : "Pending"
                                }
                            </span>

                        </div>
                        <p className="text-sm text-gray-700">Academic background and qualifications</p>
                    </div>

                </div>

                {/* Right Column */}
                <div className="space-y-4">
                    <div className="p-4 bg-gray-50 rounded-lg border">
                        <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold">Skills</h4>
                            <span className={`inline-flex items-center gap-1 text-sm rounded px-1 ${skills?.length > 0
                                ? "text-green-600 border border-green-600"
                                : skills?.length === 0
                                    ? "text-gray-500 border border-gray-300"
                                    : "text-yellow-500 border border-yellow-500"
                                }`}>
                                {skills?.length > 0
                                    ? <><CheckCircle className="w-3 h-3" /> Complete</>
                                    : skills?.length === 0
                                        ? "Optional"
                                        : "Pending"
                                }
                            </span>

                        </div>
                        <p className="text-sm text-gray-700">Technical and soft skills</p>
                    </div>


                    <div className="p-4 bg-gray-50 rounded-lg border">
                        <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold">Additional Sections</h4>
                            <span className={`inline-flex items-center gap-1 text-sm  rounded px-1 ${projects?.length > 0 || certifications?.length > 0 || languages?.length > 0
                                ? "text-green-600 border-green-600"
                                : "text-gray-500 border-gray-300"
                                }`}>
                                {projects?.length > 0 || certifications?.length > 0 || languages?.length > 0 ? (
                                    <><CheckCircle className="w-3 h-3" /> Complete</>
                                ) : "Optional"}
                            </span>
                        </div>
                        <p className="text-sm text-gray-700">Projects, certifications, and languages</p>
                    </div>


                    <div className="p-4 bg-gray-50 rounded-lg border">
                        <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold">References</h4>
                            <span className={`inline-flex items-center gap-1 text-sm rounded px-1 ${references?.length > 0 ? "text-green-600 " : "text-gray-500 "
                                }`}>
                                {references?.length > 0 ? (
                                    <><CheckCircle className="w-3 h-3" /> Complete</>
                                ) : "Optional"}
                            </span>
                        </div>
                        <p className="text-sm text-gray-700">Professional references</p>
                    </div>

                </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t">
                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg">
                    <Download className="w-4 h-4" />
                    Download PDF
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border rounded-lg">
                    <Eye className="w-4 h-4" />
                    Preview Resume
                </button>
                <button className="flex items-center gap-2 px-4 py-2 border rounded-lg">
                    <Edit className="w-4 h-4" />
                    Edit Resume
                </button>
            </div>

            {/* Tips */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="text-blue-900 mb-2">💡 Resume Tips</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                    <li>• Keep your resume to 1-2 pages for most positions</li>
                    <li>• Use action verbs and quantify your achievements</li>
                    <li>• Tailor your resume for each job application</li>
                    <li>• Proofread carefully for spelling and grammar</li>
                </ul>
            </div>
        </div>
    );
}
