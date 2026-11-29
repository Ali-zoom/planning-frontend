import { api } from "@/lib/api";
import { AddProjectData } from "@/lib/validation/zod-schema";
import {
  useMutation,
  UseMutationResult,
  useQueryClient,
} from "@tanstack/react-query";
import axios, { AxiosError } from "axios";
import React from "react";

interface DataResponse {
  result: string;
}

const addProject = async (data: AddProjectData): Promise<DataResponse> => {
  const result = await api.post<DataResponse>(`/projects/create-project`, data);
  return result.data;
};

const useAddProject = (): UseMutationResult<
  DataResponse,
  AxiosError,
  AddProjectData
> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: addProject,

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

export default useAddProject;
