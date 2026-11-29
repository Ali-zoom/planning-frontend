import ProjectDetailsForm from "@/componants/project-details/ProjectDetailsForm";
import { Separator } from "@/components/ui/separator";
import React, { Suspense } from "react";

const ProjectByIdPage = () => {
  return (
    <main className="myContainer mt-4">
      <div className="mb-6">
        <h1 className="text-xl font-bold tracking-tight">تعديل المشاريع</h1>
        <p className="text-muted-foreground text-sm mt-1 ">
          تعديل بيانات المشاريع
        </p>
      </div>
      <div className=" w-1/2 mx-auto mb-6">
        <Separator />
      </div>
      <Suspense>
        <ProjectDetailsForm />
      </Suspense>
    </main>
  );
};

export default ProjectByIdPage;
