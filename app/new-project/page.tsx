import AddProjectForm from "@/componants/new-project/AddProjectForm";
import { Separator } from "@/components/ui/separator";
import React from "react";

const NewProjectPage = () => {
  return (
    <main className="myContainer mt-4">
      <div className="mb-6">
        <h1 className="text-xl font-bold tracking-tight">اضافة المشاريع</h1>
        <p className="text-muted-foreground text-sm mt-1">
          اضافة بيانات المشاريع
        </p>
      </div>
      <div className=" w-1/2 mx-auto mb-6">
        <Separator />
      </div>

      <AddProjectForm />
    </main>
  );
};

export default NewProjectPage;
