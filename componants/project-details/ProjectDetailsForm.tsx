"use client";

import useGetProjectDetails from "@/hooks/useGetProjectDetails";
import { useParams, useSearchParams } from "next/navigation";
import ProjectEditForm from "./ProjectEditForm";

const ProjectDetailsForm = () => {
  const params = useParams();

  const { projectID } = params;

  const intParams = Number(projectID);

  const { data, isLoading, isError, error } = useGetProjectDetails(intParams);
  if (isLoading) {
    return <p>جار تحميل البيانات</p>;
  }

  if (isError) {
    return <p>حدث خطأ</p>;
  }

  if (!data?.project) {
    return <p>المشروع غير موجود</p>;
  }

  return <ProjectEditForm project={data.project} />;
};

export default ProjectDetailsForm;
