"use client";
import React, { useState } from "react";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MakawenatSchema, MakawenatType } from "@/lib/validation/zod-schema";
import { FieldErrors, Form, useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";

import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import AccordionCard from "./AccordionCard";
import useEditMakawen from "@/hooks/useUpdateMakawen";
import Link from "next/link";

interface Props {
  makawen: MakawenatType;
}

const MakawenEditForm = ({ makawen }: Props) => {
  const {
    register,
    handleSubmit,
    setError,
    control,
    getValues,
    reset,

    formState: { errors },
  } = useForm<MakawenatType>({
    mode: "onChange",
    resolver: zodResolver(MakawenatSchema),
    defaultValues: {
      mukwenID: makawen.mukwenID,
      projectID: makawen.projectID,
      mukwenName: makawen.mukwenName,
      KulfaTotal: makawen.KulfaTotal,
      txtehala: makawen.txtehala,
      txtcompany: makawen.txtcompany,
      txtakedNumber: makawen.txtakedNumber,
      dtakedDate: makawen.dtakedDate
        ? makawen.dtakedDate.split("/").reverse().join("-")
        : "",
      txtContractName: makawen.txtContractName,
      txtMobashraDate: makawen.txtMobashraDate
        ? makawen.txtMobashraDate.split("/").reverse().join("-")
        : "",
      txtnotes: makawen.txtnotes,
      motabaa_fanya:
        makawen.motabaa_fanya?.map((item) => ({
          ...item,
          bookDate: item.bookDate
            ? item.bookDate.split("/").reverse().join("-")
            : "",
          txtEstelamDate: item.txtEstelamDate
            ? item.txtEstelamDate.split("/").reverse().join("-")
            : "",
        })) ?? [],

      motabaa_Maly: makawen.motabaa_Maly,
      motabaa_Qanwn: makawen.motabaa_Qanwn,
      projects: makawen.projects,
    },
  });

  const onInvalid = (errors: FieldErrors<MakawenatType>) => {
    console.log("Validation errors:", errors);

    Object.entries(errors).forEach(([field, error]) => {
      console.log(`${field}: ${error?.message}`);
    });
  };

  const queryClient = useQueryClient();
  const router = useRouter();
  const editMakawen = useEditMakawen();
  const onSubmit = async (data: MakawenatType) => {
    //  console.log("data ========", data);
    // console.log("data makwenat ========", data.makwenat);
    editMakawen.mutate(
      { id: makawen.mukwenID, data },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({
            queryKey: ["makawen", { makawenId: makawen.mukwenID }],
            exact: true,
          });
          queryClient.invalidateQueries({
            queryKey: ["makawenat-list"],
            exact: false,
          });
          queryClient.invalidateQueries({
            queryKey: ["project-list"],
            exact: false,
          });
          queryClient.invalidateQueries({
            queryKey: ["project", { projectId: makawen.projectID }],
            exact: true,
          });

          toast.success("تم تعديل المكون بنجاح");

          router.push("/makawenat");
        },
        onError: (error) => {
          toast.error("خطأ في تعديل المكون ");
        },
      },
    );
  };

  return (
    <section>
      <form onSubmit={handleSubmit(onSubmit, onInvalid)} className="space-y-4">
        {/* //project name */}
        <div className="flex">
          <Field className="w-full relative">
            <FieldLabel htmlFor="proName">اسم المشروع</FieldLabel>

            <Textarea
              id="proName"
              readOnly
              placeholder="اسم المشروع"
              {...register("projects.proname")}
              aria-invalid={!!errors.projects?.proname}
            />
          </Field>
        </div>
        {/* //mukawen name */}
        <div className="flex">
          <Field className="w-full relative">
            <FieldLabel htmlFor="mukawenName">اسم المكون</FieldLabel>

            <Textarea
              id="mukawenName"
              placeholder="اسم المكون"
              {...register("mukwenName")}
              aria-invalid={!!errors.mukwenName}
            />
          </Field>
        </div>

        {/* //kulaf */}
        <div className="flex  items-center gap-x-5 ">
          <Field className="relative">
            <FieldLabel htmlFor="kulfaKulea">الكلفة الكلية</FieldLabel>
            <Input
              className="hide-arrows"
              id="kulfaKulea"
              type="number"
              placeholder="الكلفة الكلية"
              {...register("KulfaTotal")}
              aria-invalid={!!errors.KulfaTotal}
            />
          </Field>
          <Field className="relative">
            <FieldLabel htmlFor="kulfaEhala">كلفة الاحالة</FieldLabel>
            <Input
              className="hide-arrows"
              id="kulfaEhala"
              type="number"
              placeholder="كلفة الاحالة"
              {...register("txtehala")}
              aria-invalid={!!errors.txtehala}
            />
          </Field>
        </div>

        {/* //company name */}
        <div className="flex">
          <Field className="relative">
            <FieldLabel htmlFor="companyName"> اسم الشركة </FieldLabel>
            <Input
              className="hide-arrows"
              id="companyName"
              type="text"
              placeholder="اسم الشركة "
              {...register("txtcompany")}
              aria-invalid={!!errors.txtcompany}
            />
          </Field>
        </div>

        {/* //contract number and date */}
        <div className="flex  items-center gap-x-5 ">
          <Field className="relative">
            <FieldLabel htmlFor="contractNo"> رقم العقد</FieldLabel>
            <Input
              className="hide-arrows"
              id="contractNo"
              type="number"
              placeholder="رقم العقد"
              {...register("txtakedNumber")}
              aria-invalid={!!errors.txtakedNumber}
            />
          </Field>
          <Field className="relative">
            <FieldLabel htmlFor="contractDate"> تاريخ العقد</FieldLabel>
            <Input
              id="contractDate"
              type="date"
              placeholder="تاريخ العقد"
              {...register("dtakedDate")}
              aria-invalid={!!errors.dtakedDate}
            />
          </Field>

          <Field className="relative">
            <FieldLabel htmlFor="mubashraDate"> تاريخ المباشرة</FieldLabel>
            <Input
              id="mubashraDate"
              type="date"
              placeholder="تاريخ المباشرة"
              {...register("txtMobashraDate")}
              aria-invalid={!!errors.txtMobashraDate}
            />
          </Field>
        </div>

        {/* contract namr */}
        <div className="flex">
          <Field className="relative">
            <FieldLabel htmlFor="contractName"> اسم العقد</FieldLabel>
            <Input
              id="contractName"
              type="text"
              placeholder="اسم العقد"
              {...register("txtContractName")}
              aria-invalid={!!errors.txtContractName}
            />
          </Field>
        </div>

        {/* //note */}
        <div className="flex">
          <Field className="w-full relative">
            <FieldLabel htmlFor="notess">الملاحظات </FieldLabel>

            <Textarea
              id="notess"
              placeholder="الملاحظات "
              {...register("txtnotes")}
              aria-invalid={!!errors.txtnotes}
            />
          </Field>
        </div>

        {/* accordion */}
        <AccordionCard control={control} />
        {/* <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              إلغاء
            </Button> */}

        <Button className="w-full" type="submit">
          حفظ{" "}
        </Button>
        <Button className="w-full mb-6" variant={"destructive"}>
          <Link className="w-full" href={"/makawenat"}>
            الغاء
          </Link>
        </Button>
      </form>
    </section>
  );
};

export default MakawenEditForm;
