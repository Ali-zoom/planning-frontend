"use client";

import { api } from "@/lib/api";
import { project_tab } from "@/lib/types";
import { MakawenatType } from "@/lib/validation/zod-schema";
import { useQuery, UseQueryResult } from "@tanstack/react-query";

export type MakawenatResponse = {
  makawenats: MakawenatType[];
  totalMakawenat: number;
  totalPages: number;
  currentPage: number;
  limit: number;
};

export const fetchMakawenat = async (
  page: number,
  limit: number,
  search?: string,
): Promise<MakawenatResponse> => {
  const result = await api.get<MakawenatResponse>("makawenat/all-makawenat", {
    params: { page, limit, search },
  });

  return result.data;
};

const useGetMakawenatPagination = (
  page: number,
  limit: number,
  search?: string,
): UseQueryResult<MakawenatResponse> => {
  return useQuery({
    queryKey: ["makawenat-list", { page, limit, search }],
    queryFn: () => fetchMakawenat(page, limit, search),
    staleTime: 1000 * 60 * 60,
    gcTime: 1000 * 60 * 60 * 2,
    // refetchOnMount: false,
    // refetchOnWindowFocus: false,
    // refetchOnReconnect: false,
  });
};

export default useGetMakawenatPagination;
