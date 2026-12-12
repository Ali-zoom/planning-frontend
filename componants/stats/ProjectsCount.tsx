"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import useGetProjecsCount from "@/hooks/useGetProjectsCount";
import { FolderKanban, Blocks } from "lucide-react";

const ProjectsCount = () => {
  const { data, isPending, isLoading, isError, error } = useGetProjecsCount();
  if (isPending) return <p className="animate-bounce"> جار تحميل البيانات</p>;

  if (isError) {
    return <p className="text-red-500">خطا في تحميل البيانات</p>;
  }

  const { totalProjects, totalMakawenat } = data;
  return (
    <div>
      {/* Statistics Cards */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              إجمالي المشاريع
            </CardTitle>

            <FolderKanban className="h-5 w-5 text-blue-500" />
          </CardHeader>

          <CardContent>
            <div className="text-3xl font-bold tabular-nums">
              {totalProjects}
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              عدد المشاريع المسجلة في النظام
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              إجمالي المكونات
            </CardTitle>

            <Blocks className="h-5 w-5 text-green-500" />
          </CardHeader>

          <CardContent>
            <div className="text-3xl font-bold tabular-nums">
              {totalMakawenat}
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              مجموع مكونات جميع المشاريع
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ProjectsCount;
