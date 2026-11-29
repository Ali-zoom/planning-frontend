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

interface ProjectEditType {
  id: number;
  data: EditProjectData;
}

const ediProject = async ({
  id,
  data,
}: ProjectEditType): Promise<DataResponse> => {
  const result = await api.put<DataResponse>(
    `/projects/update-project/${id}`,
    data,
  );
  return result.data;
};

const useEditProject = (): UseMutationResult<
  DataResponse,
  AxiosError,
  ProjectEditType
> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ediProject,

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

export default useEditProject;
