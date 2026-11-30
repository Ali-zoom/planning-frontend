

"use client";

import { useState } from "react";
import MakawenatSearchInput from "./MakawenatSearchInput";
import MakawenatData from "./MakawenatData";

const MakawenatMain = () => {
  const [search, setSearch] = useState<string>("");
  return (
    <>
      <MakawenatSearchInput search={search} setSearch={setSearch} />
      <MakawenatData search={search} setSearch={setSearch} />
    </>
  );
};

export default MakawenatMain;
