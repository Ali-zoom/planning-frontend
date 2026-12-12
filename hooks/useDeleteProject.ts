import { api } from "@/lib/api";
import { AddProjectData, EditProjectData } from "@/lib/validation/zod-schema";
import {
  useMutation,
  UseMutationResult,
  useQueryClient,
} from "@tanstack/react-query";
import { AxiosError } from "axios";

interface DataResponse {
  result: string;
}

interface ProjectDeleteType {
  id: number;
}

const deleteProject = async ({
  id,
}: ProjectDeleteType): Promise<DataResponse> => {
  const result = await api.delete<DataResponse>(
    `projects/delete-project/${id}`,
  );
  return result.data;
};

const useDeleteProject = (): UseMutationResult<
  DataResponse,
  AxiosError,
  ProjectDeleteType
> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteProject,

    onSuccess: (data) => {
      // console.log("user added successfully");
      //update the cache for the "all-project" query
      //   queryClient.invalidateQueries({
      //     queryKey: ["project-list"],
      //     exact: false,
      //   });
    },
  });
};

export default useDeleteProject;
