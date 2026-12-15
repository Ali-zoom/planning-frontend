"use client";
import React, { useEffect, useState } from "react";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  AddMakawenatData,
  EditProjectData,
  EditProjectSchema,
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
import { AddMakwenatDialog } from "./AddMakwenatDialog";
import { PlusCircleIcon, TrashIcon, TrashOffIcon } from "lucide-react";
import { EditMakwenatDialog } from "../new-project/EditMakwenatDialog";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import useEditProject from "@/hooks/useEditProject";
import { toast } from "sonner";
import useDeleteProject from "@/hooks/useDeleteProject";
import { DeleteProjectDialog } from "./DeleteProjectDialog";

interface Props {
  project: EditProjectData;
}

const ProjectEditForm = ({ project }: Props) => {
  const {
    register,
    handleSubmit,
    setError,
    control,
    getValues,
    reset,

    formState: { errors },
  } = useForm<EditProjectData>({
    mode: "onChange",
    resolver: zodResolver(EditProjectSchema),
    defaultValues: {
      proID: project.proID,
      Estethmar: project.Estethmar,
      Bab: project.Bab,
      Keshem: project.Keshem,
      Qataa: project.Qataa,
      Mada: project.Mada,
      Nawaa: project.Nawaa,
      Tasalsl: project.Tasalsl,
      proname: project.proname,
      KalfaEdrag: project.KalfaEdrag,
      Jehamostafed: project.Jehamostafed,
      EdragYear: project.EdragYear,

      notes: project.notes,
      currentKulfa: project.currentKulfa,

      makwenat:
        project.makwenat?.map((item) => ({
          ...item,
          txtMobashraDate: item.txtMobashraDate
            ? item.txtMobashraDate.split("/").reverse().join("-")
            : "",

             dtakedDate: item.dtakedDate
            ? item.dtakedDate.split("/").reverse().join("-")
            : "",
        })) ?? [],
    },
  });

  //update the form when project changed
  useEffect(() => {
    if (project) {
      reset({
        ...project,
        makwenat:
          project.makwenat?.map((item) => ({
            ...item,
            txtMobashraDate: item.txtMobashraDate
              ? item.txtMobashraDate.split("/").reverse().join("-")
              : "",
          })) ?? [],
      });
    }
  }, [project, reset]);

  const { fields, append, update, remove } = useFieldArray({
    control,
    name: "makwenat",
  });

  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [openMakwenat, setOpenMakwenat] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editingData, setEditingData] = useState<AddMakawenatData | null>(null);

  //editin functions
  const handleEditClick = (index: number) => {
    const rowData = getValues(`makwenat.${index}`);
    if (!rowData) return;

    setEditingIndex(index);
    setEditingData(rowData);
    setOpenEdit(true);
  };

  const handleEditSave = (data: AddMakawenatData) => {
    if (editingIndex !== null) update(editingIndex, data);
  };

  const onInvalid = (errors: FieldErrors<AddMakawenatData>) => {
    console.log("Validation errors:", errors);

    Object.entries(errors).forEach(([field, error]) => {
      console.log(`${field}: ${error?.message}`);
    });
  };

  const queryClient = useQueryClient();
  const router = useRouter();
  const editProject = useEditProject();
  const deleteProject = useDeleteProject();
  const handleDeleteProjectById = () => {
    deleteProject.mutate(
      { id: project.proID },
      {
        onSuccess: async () => {
          await Promise.all([
            queryClient.invalidateQueries({
              queryKey: ["project-list"],
            }),

            queryClient.invalidateQueries({
              queryKey: ["makawenat-list"],
            }),
          ]);

          toast.success("تم حذف المشروع بنجاح");

          router.push("/");
        },
        onError: (error) => {
          toast.error("خطأ في حذف المشروع ");
        },
      },
    );
  };
  const onSubmit = async (data: EditProjectData) => {
    // console.log("data ========", data);
    // console.log("data makwenat ========", data.makwenat);
    editProject.mutate(
      { id: project.proID, data },
      {
        onSuccess: async () => {
          await Promise.all([
            queryClient.invalidateQueries({
              queryKey: ["project", { projectId: project.proID }],
              exact: true,
            }),

            queryClient.invalidateQueries({
              queryKey: ["project-list"],
            }),

            queryClient.invalidateQueries({
              queryKey: ["makawenat-list"],
            }),
          ]);

          toast.success("تم تعديل المشروع بنجاح");

          router.push("/");
        },
        onError: (error) => {
          toast.error("خطأ في تعديل المشروع ");
        },
      },
    );
  };

  const [open, setOpen] = useState(false);

  return (
    <section>
      <form
        onSubmit={handleSubmit(onSubmit, onInvalid)}
        className="flex flex-col gap-y-5"
      >
        {/* //tabweeb */}
        <div className="flex  items-center gap-x-5 ">
          <Field className="w-full max-w-16 relative">
            <FieldLabel htmlFor="esthmar">الاستثمار</FieldLabel>
            <Input
              className="hide-arrows"
              id="esthmar"
              type="number"
              {...register("Estethmar")}
              aria-invalid={!!errors.Estethmar}
            />
            {/* <FieldDescription className="absolute top-full text-destructive">
              {errors.Estethmar?.message}
            </FieldDescription> */}
          </Field>
          <Field className="w-full max-w-16 relative">
            <FieldLabel htmlFor="bab">الباب</FieldLabel>
            <Input
              className="hide-arrows"
              id="bab"
              type="number"
              defaultValue={52}
              {...register("Bab")}
              aria-invalid={!!errors.Bab}
            />
          </Field>
          <Field className="w-full max-w-16 relative">
            <FieldLabel htmlFor="keshem">القسم</FieldLabel>
            <Input
              id="keshem"
              type="number"
              className="hide-arrows"
              {...register("Keshem")}
              aria-invalid={!!errors.Keshem}
            />
          </Field>
          <Field className="w-full max-w-16 relative">
            <FieldLabel htmlFor="qataa">القطاع</FieldLabel>
            <Input
              id="qataa"
              type="number"
              className="hide-arrows"
              {...register("Qataa")}
              aria-invalid={!!errors.Qataa}
            />
          </Field>
          <Field className="w-full max-w-16 relative">
            <FieldLabel htmlFor="mada">مادة</FieldLabel>
            <Input
              id="mada"
              type="number"
              className="hide-arrows"
              {...register("Mada")}
              aria-invalid={!!errors.Mada}
            />
          </Field>
          <Field className="w-full max-w-16 relative">
            <FieldLabel htmlFor="nawaa">النوع</FieldLabel>
            <Input
              id="nawaa"
              type="number"
              className="hide-arrows"
              {...register("Nawaa")}
              aria-invalid={!!errors.Nawaa}
            />
          </Field>
          <Field className="w-full max-w-16 relative">
            <FieldLabel htmlFor="tasalsel">التسلسل</FieldLabel>
            <Input
              id="tasalsel"
              type="number"
              className="hide-arrows"
              {...register("Tasalsl")}
              aria-invalid={!!errors.Tasalsl}
            />
          </Field>
        </div>
        {/* //project name */}
        <div className="flex">
          <Field className="w-full relative">
            <FieldLabel htmlFor="proName">اسم المشروع</FieldLabel>

            <Textarea
              id="proName"
              placeholder="اسم المشروع"
              {...register("proname")}
              aria-invalid={!!errors.proname}
            />
            {/* <FieldDescription className="absolute top-full text-destructive text-xs font-semibold">
              {errors.proname?.message}
            </FieldDescription> */}
          </Field>
        </div>

        {/* //kulaf */}
        <div className="flex  items-center gap-x-5 ">
          <Field className="relative">
            <FieldLabel htmlFor="kulfaEdrag">كلفة الادراج</FieldLabel>
            <Input
              className="hide-arrows"
              id="kulfaEdrag"
              type="number"
              placeholder="كلفة الادراج"
              {...register("KalfaEdrag")}
              aria-invalid={!!errors.KalfaEdrag}
            />
          </Field>
          <Field className="relative">
            <FieldLabel htmlFor="kulfaHalya">الكلفة الحالية</FieldLabel>
            <Input
              className="hide-arrows"
              id="kulfaHalya"
              type="number"
              placeholder="الكلفة الحالية"
              {...register("currentKulfa")}
              aria-invalid={!!errors.currentKulfa}
            />
          </Field>
          <Field className="relative">
            <FieldLabel htmlFor="edragYear">سنة الادراج</FieldLabel>
            <Input
              className="hide-arrows"
              id="edragYear"
              type="number"
              placeholder="سنة الادراج"
              {...register("EdragYear")}
              aria-invalid={!!errors.EdragYear}
            />
          </Field>
        </div>

        {/* jeha Mostafeda */}
        <div className="flex items-center">
          <Field className="relative">
            <FieldLabel htmlFor="jehaMostafeda">الجهة المستفيدة</FieldLabel>
            <Input
              id="jehaMostafeda"
              placeholder="الجهة المستفيدة"
              type="text"
              {...register("Jehamostafed")}
              aria-invalid={!!errors.Jehamostafed}
            />
          </Field>
        </div>

        {/* //notes */}
        <div className="flex">
          <Field className="w-full relative ">
            <FieldLabel htmlFor="notes">الملاحظات</FieldLabel>

            <Textarea
              id="notes"
              placeholder="الملاحظات"
              {...register("notes")}
              aria-invalid={!!errors.notes}
            />
          </Field>
        </div>

        <div className=" rounded-md border">
          <Table className="w-full">
            <TableHeader>
              <TableRow>
                <TableHead># </TableHead>

                <TableHead className="w-200 text-center">اسم المكون</TableHead>
                <TableHead className="text-center">الشركة </TableHead>
                <TableHead className="w-50 text-center">الإجراءات</TableHead>
              </TableRow>
            </TableHeader>

            {/* <TableBody {...register("makwenat")}>
                     {makwenat.length === 0 ? (
                       <TableRow>
                         <TableCell colSpan={2} className="text-center">
                           No users found.
                         </TableCell>
                       </TableRow>
                     ) : (
                       users.map((user: User) => (
                         <TableRow key={user.id}>
                           <TableCell>{user.name ?? "—"}</TableCell>
                           <TableCell>{user.email}</TableCell>
                         </TableRow>
                       ))
                     )}
                   </TableBody> */}
            <TableBody>
              {fields.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={4}
                    className="text-center text-muted-foreground"
                  >
                    لا توجد مكونات
                  </TableCell>
                </TableRow>
              ) : (
                fields.map((field, index) => (
                  <TableRow className="" key={field.id}>
                    <TableCell>
                      <label htmlFor="">{index + 1}</label>
                    </TableCell>
                    <TableCell className="w-120">
                      <Input
                        readOnly
                        {...register(`makwenat.${index}.mukwenName`)}
                        aria-invalid={!!errors.makwenat?.[index]?.mukwenName}
                      />
                    </TableCell>

                    <TableCell className="w-80">
                      <Input
                        readOnly
                        {...register(`makwenat.${index}.txtcompany`)}
                        aria-invalid={!!errors.makwenat?.[index]?.txtcompany}
                      />
                    </TableCell>

                    <TableCell className="  flex items-center justify-center gap-x-2">
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => handleEditClick(index)}
                      >
                        تعديل
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="destructive"
                        onClick={() => remove(index)}
                      >
                        حذف
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
          <Button
            className="p-4"
            type="button"
            onClick={() => setOpenMakwenat(true)}
          >
            <PlusCircleIcon />
          </Button>
        </div>
        <Button type="submit">حفظ</Button>
        <Button className="w-full" variant={"destructive"}>
          <Link className="w-full" href={"/"}>
            الغاء
          </Link>
        </Button>

        <Button
          onClick={() => setOpenDeleteDialog(true)}
          className="w-full mb-6"
          variant={"destructive"}
        >
          حذف
        </Button>
      </form>
      <AddMakwenatDialog
        open={openMakwenat}
        onOpenChange={setOpenMakwenat}
        onAdd={(data) => append(data)}
      />

      <EditMakwenatDialog
        open={openEdit}
        onOpenChange={setOpenEdit}
        data={editingData}
        onSave={handleEditSave}
      />

      <DeleteProjectDialog
        open={openDeleteDialog}
        onOpenChange={setOpenDeleteDialog}
        onDelete={handleDeleteProjectById}
      />
    </section>
  );
};

export default ProjectEditForm;
