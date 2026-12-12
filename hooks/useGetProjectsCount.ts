import { api } from "@/lib/api";
import {
  useQuery,
  useQueryClient,
  UseQueryResult,
} from "@tanstack/react-query";

export type ProjectsResponse = {
  totalProjects: number;
  totalMakawenat: number;
};

export const fetchProjectCount = async (): Promise<ProjectsResponse> => {
  const result = await api.get<ProjectsResponse>(`/projects/projects/counts`);
  return result.data;
};

const useGetProjecsCount = (): UseQueryResult<ProjectsResponse> => {
  const query = useQuery({
    queryKey: ["projects-count"],
    queryFn: () => {
      return fetchProjectCount();
    },
    staleTime: 1000 * 60 * 1, // 1 minute
    // refetchInterval:1000*15 //15 ms
  });
  return query;
};

export default useGetProjecsCount;
