"use client"
import { useParams } from "next/navigation";
import EditorWizard from "@/app/components/EditorWizard";

export default function  EditorPage() {
    const {id} = useParams()

    return (
        <div className="">
            <h1 className="text-2xl font-bold mb-6">{id === "new" ? "Create Resume" : `Edit Resume ${id}`}</h1>
            <EditorWizard/>
        </div>
    )
}
