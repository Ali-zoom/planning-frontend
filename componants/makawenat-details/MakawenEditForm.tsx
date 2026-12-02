

"use client";
import React, { useState } from "react";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  AddMakawenatData,
  EditProjectData,
  EditProjectSchema,
  MakawenatSchema,
  MakawenatType,
} from "@/lib/validation/zod-schema";
import { FieldErrors, useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PlusCircleIcon } from "lucide-react";
import { EditMakwenatDialog } from "../new-project/EditMakwenatDialog";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import useEditProject from "@/hooks/useEditProject";
import { toast } from "@/components/ui/toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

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
dtakedDate: makawen.dtakedDate ? makawen.dtakedDate.split("/").reverse().join("-") : "",
txtContractName: makawen.txtContractName,
txtMobashraDate:   makawen.txtMobashraDate
            ? makawen.txtMobashraDate.split("/").reverse().join("-")
            : "",
txtnotes: makawen.txtnotes,
motabaa_fanya: makawen.motabaa_fanya,
motabaa_Maly: makawen.motabaa_Maly,
motabaa_Qanwn: makawen.motabaa_Qanwn,
projects: makawen.projects,
    },
  });



     
  

  const { fields, append, update, remove } = useFieldArray({
    control,
    name: "motabaa_fanya",
  });
  const [openMakwenat, setOpenMakwenat] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editingData, setEditingData] = useState<MakawenatType | null>(null);

  //editin functions
  // const handleEditClick = (index: number) => {
  //   const rowData = getValues(`makwenat.${index}`);
  //   if (!rowData) return;

  //   setEditingIndex(index);
  //   setEditingData(rowData);
  //   setOpenEdit(true);
  // };

  const handleEditSave = (data: MakawenatType) => {
    // if (editingIndex !== null) update(editingIndex, data);
  };

  const onInvalid = (errors: FieldErrors<MakawenatType>) => {
    console.log("Validation errors:", errors);

    Object.entries(errors).forEach(([field, error]) => {
      console.log(`${field}: ${error?.message}`);
    });
  };

  const queryClient = useQueryClient();
  const router = useRouter();
  // const editProject = useEditProject();
  const onSubmit = async (data: MakawenatType) => {
    // console.log("data ========", data);
    // console.log("data makwenat ========", data.makwenat);
    // // editProject.mutate(
    //   { id: project.proID, data },
    //   {
    //     onSuccess: () => {
    //       queryClient.invalidateQueries({
    //         queryKey: ["project-list"],
    //         exact: false,
    //       });
    //       toast.add({
    //         type: "success",
    //         description: "تم تعديل المشروع بنجاح",
    //       });
    //       reset();
    //       router.push("/");
    //     },
    //     onError: (error) => {
    //       toast.add({
    //         type: "error",
    //         description: "خطأ في تعديل المشروع ",

    //         priority: "high",
    //       });
    //     },
    //   },
    // );
  };

  const [open, setOpen] = useState(false);

  return (
    <section>
      <form
          onSubmit={handleSubmit(onSubmit, onInvalid)}
          className="space-y-4"
        >

            {/* //project name */}
          <div className="flex">
            <Field className="w-full relative">
              <FieldLabel htmlFor="proName">اسم المشروع</FieldLabel>

              <Textarea
                id="proName"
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

            {/* <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              إلغاء
            </Button> */}

            <Button type="submit">حفظ </Button>
        </form>
      

{/* accordion */}
<Card className="w-full p-4 my-4 ">
  <CardHeader>
        <CardTitle className="text-lg font-semibold">متابعة المشروع:</CardTitle>
        <CardDescription>
          متابعة المشروع من حيث المتابعة الفنية والمالية والقانونية
        </CardDescription>
      </CardHeader>
<Accordion defaultValue={["shipping"]} className="w-full ">
      <AccordionItem value="shipping">
        <AccordionTrigger className="text-md font-semibold">
          المتابعة الفنية
        </AccordionTrigger>
        <AccordionContent>
          We offer standard (5-7 days), express (2-3 days), and overnight
          shipping. Free shipping on international orders.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="returns">
        <AccordionTrigger className="text-md font-semibold">
          المتابعة القانونية
        </AccordionTrigger>
        <AccordionContent>
          Returns accepted within 30 days. Items must be unused and in original
          packaging. Refunds processed within 5-7 business days.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="support">
        <AccordionTrigger className="text-md font-semibold">
          المتابعة المالية
        </AccordionTrigger>
        <AccordionContent>
          Reach us via email, live chat, or phone. We respond within 24 hours
          during business days.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
    </Card>
      {/* <AddMakwenatDialog
        open={openMakwenat}
        onOpenChange={setOpenMakwenat}
        onAdd={(data) => append(data)}
      />

      <EditMakwenatDialog
        open={openEdit}
        onOpenChange={setOpenEdit}
        data={editingData}
        onSave={handleEditSave}
      /> */}
    </section>
  );
};

export default MakawenEditForm;

