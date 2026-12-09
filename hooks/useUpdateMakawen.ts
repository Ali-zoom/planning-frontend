import { api } from "@/lib/api";
import { AddProjectData, EditMakawenatType, EditProjectData } from "@/lib/validation/zod-schema";
import {
  useMutation,
  UseMutationResult,
  useQueryClient,
} from "@tanstack/react-query";
import { AxiosError } from "axios";

interface DataResponse {
  result: string;
}

interface MakawenEditType {
  id: number;
  data: EditMakawenatType;
}

const editMakawen = async ({
  id,
  data,
}: MakawenEditType): Promise<DataResponse> => {
  const result = await api.put<DataResponse>(
    `/makawenat/update-makawen/${id}`,
    data,
  );
  return result.data;
};

const useEditMakawen = (): UseMutationResult<
  DataResponse,
  AxiosError,
  MakawenEditType
> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: editMakawen,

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

export default useEditMakawen;
