

"use client";

import useGetProjectDetails from "@/hooks/useGetProjectDetails";
import { useParams, useSearchParams } from "next/navigation";
import useGetMakawenatDetails from "@/hooks/useGetMakawenatDetails";
import MakawenEditForm from "./MakawenEditForm";

const MakawenatDetailsForm = () => {
  const params = useParams();

  const { makawenID } = params;

  const intParams = Number(makawenID);

  const { data, isLoading, isError, error } = useGetMakawenatDetails(intParams);
  if (isLoading) {
    return <p>جار تحميل البيانات</p>;
  }

  if (isError) {
    return <p className="text-destructive">حدث خطأ</p>;
  }

  if (!data?.makawen) {
    return <p className="text-destructive">المكون غير موجود</p>;
  }

return <MakawenEditForm makawen={data.makawen} />;
};

export default MakawenatDetailsForm;
