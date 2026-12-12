import { api } from "@/lib/api";
import { project_tab } from "@/lib/types";
import { MakawenatType } from "@/lib/validation/zod-schema";
import {
  useQuery,
  useQueryClient,
  UseQueryResult,
} from "@tanstack/react-query";
import axios from "axios";
import React from "react";

export type MakawenatResponse = {
  makawen: MakawenatType;
};

export const fetchMakawenat = async (
  makawenId: number,
): Promise<MakawenatResponse> => {
  const result = await api.get<MakawenatResponse>(
    `/makawenat/makawen/${makawenId}`,
  );
  return result.data;
};

const useGetMakawenatDetails = (
  makawenId: number,
): UseQueryResult<MakawenatResponse> => {
  //get data from cached first
  const queryClient = useQueryClient();
  let getCashedDate;
  getCashedDate = queryClient.getQueriesData<{ makawenats: MakawenatType[] }>({
    queryKey: ["makawenat-list"],
    exact: false,
  });

  const makawen = getCashedDate
    .flatMap(([, data]) => data?.makawenats ?? [])
    .find((m) => m.mukwenID === Number(makawenId));
  //console.log("hi from makawenat cached data makawenat", makawen);
  const query = useQuery({
    queryKey: ["makawen", { makawenId }],
    queryFn: () => {
      //    console.log("Calling NestJS API...");
      return fetchMakawenat(makawenId);
    },
    staleTime: 1000 * 60 * 5, // 5 minute
    // refetchInterval:1000*15 //15 ms
    initialData: makawen ? { makawen } : undefined,
  });
  return query;
};

export default useGetMakawenatDetails;
