

"use client";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

import { useRouter } from "next/navigation";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import {  useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import useGetMakawenatPagination, { fetchMakawenat } from "@/hooks/useGetMakawenatPagaination";
import { MakawenatCard } from "./MakawenatCard";

interface Props {
  search: string;
  setSearch: Dispatch<SetStateAction<string>>;
}
const MakawenatData = ({ search, setSearch }: Props) => {
  const router = useRouter();

  const limit = 8;

  const [currentPage, setCurrentPage] = useState(1);
  const [debouncedSearch, setDebouncedSearch] = useState<string>(search);
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setCurrentPage(1);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);
  const { data, isPending, isError, error, isFetching } =
    useGetMakawenatPagination(currentPage, limit, debouncedSearch);
  const queryClient = useQueryClient();
  useEffect(() => {
    if (!data || currentPage >= data.totalPages) return;

    const nextPage = currentPage + 1;

    queryClient.query({
      queryKey: [
        "makawenat-list",
        {  page: nextPage,limit: limit, search: debouncedSearch },
      ],
      queryFn: () => fetchMakawenat(nextPage, limit, debouncedSearch),
          staleTime: 1000 * 60 * 60,

    });

  }, [data,debouncedSearch, currentPage, queryClient]);



  function goToPage(page: number) {
    if (page < 1) return;

    setCurrentPage(page);
  }

  if (isPending) return <p>Loading projects...</p>;

  if (isError) {
    return <p className="text-red-500">{error.message}</p>;
  }

  const { makawenats, totalMakawenat, totalPages } = data;
  return (
    <div className="mt-4">
      <h2 className=" font-semibold">نتائج البحث ({totalMakawenat})</h2>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 items-stretch">
        {makawenats.length === 0 ? (
          <p className="text-destructive">لاتوجد بيانات تطابق البحث</p>
        ) : (
          makawenats.map((makawen) => (
            <Link
              key={makawen.mukwenID}
              href={{
                pathname: `/makawenat-details/${makawen.mukwenID}`,
              }}
            >
              <MakawenatCard
                key={makawen.mukwenID}
                name={makawen.mukwenName ?? ""}
                amount={Number(makawen.txtehala) || 0}
                company={makawen.txtcompany=== undefined || makawen.txtcompany==="" ?"لايوجد": makawen.txtcompany}
              />
            </Link>
          ))
        )}
      </div>

      {/* pagination start here */}
      {totalPages > 0 && (
        <div className="mt-2 space-y-3">
          {/* <p className="text-center text-sm text-muted-foreground">
            Page {currentPage} of {totalPages}
          </p> */}

          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  href="#"
                  aria-disabled={currentPage <= 1}
                  onClick={(event) => {
                    event.preventDefault();
                    if (currentPage > 1) {
                      goToPage(currentPage - 1);
                    }
                  }}
                />
              </PaginationItem>

              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter(
                  (page) =>
                    page === 1 ||
                    page === totalPages ||
                    Math.abs(page - currentPage) <= 1,
                )
                .map((page) => (
                  <PaginationItem key={page}>
                    <PaginationLink
                      href="#"
                      isActive={page === currentPage}
                      onClick={(event) => {
                        event.preventDefault();
                        goToPage(page);
                      }}
                    >
                      {page}
                    </PaginationLink>
                  </PaginationItem>
                ))}

              <PaginationItem>
                <PaginationNext
                  href="#"
                  aria-disabled={currentPage >= totalPages}
                  onClick={(event) => {
                    event.preventDefault();
                    if (currentPage < totalPages) {
                      goToPage(currentPage + 1);
                    }
                  }}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      )}
    </div>
  );
};

export default MakawenatData;
