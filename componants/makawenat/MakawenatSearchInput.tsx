

"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { ChangeEvent, Dispatch, SetStateAction } from "react";

interface Props {
  search: string;
  setSearch: Dispatch<SetStateAction<string>>;
}
const MakawenatSearchInput = ({ search, setSearch }: Props) => {
  const handelSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };
  return (
    <div className="flex items-center justify-between ">
      <Input
        className="max-w-sm bg-accent"
        type="search"
        placeholder="بحث في المكونات"
        onChange={handelSearchChange}
      />
      {/* <Button className=" py-5 px-3" variant={"default"}>
        <Link href={"/new-project"}> اضافة مشروع</Link>
      </Button> */}
    </div>
  );
};

export default MakawenatSearchInput;
