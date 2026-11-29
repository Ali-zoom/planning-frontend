"use client";

import { useEffect } from "react";
import { FieldErrors, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import {
  AddMakawenatData,
  AddMakwenatSchema,
  EditMakwenatData,
  EditMakwenatSchema,
} from "@/lib/validation/zod-schema";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  data: AddMakawenatData | null;
  onSave: (data: AddMakawenatData) => void;
}

export function EditMakwenatDialogForEdit({
  open,
  onOpenChange,
  data,
  onSave,
}: Props) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EditMakwenatData>({
    resolver: zodResolver(EditMakwenatSchema),
    mode: "onChange",
  });

  // Fill the form with the selected row each time the dialog opens
  useEffect(() => {
    if (open && data) reset(data);
  }, [open, data, reset]);

  const onInvalid = (errors: FieldErrors<EditMakwenatData>) => {
    console.log("Edit validation errors:", errors);
  };

  const handleSave = (values: EditMakwenatData) => {
    onSave(values);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>تعديل المكون</DialogTitle>
          <DialogDescription>عدّل معلومات المكون</DialogDescription>
        </DialogHeader>

        <form
          onSubmit={handleSubmit(handleSave, onInvalid)}
          className="space-y-4"
        >
          <div className="flex">
            <Field className="w-full relative">
              <FieldLabel htmlFor="edit-mukwenName">اسم المكون</FieldLabel>
              <Textarea
                id="edit-mukwenName"
                placeholder="اسم المكون"
                {...register("mukwenName")}
                aria-invalid={!!errors.mukwenName}
              />
            </Field>
          </div>

          <div className="flex items-center gap-x-5">
            <Field className="relative flex-1">
              <FieldLabel htmlFor="edit-kulfaTotal">الكلفة الكلية</FieldLabel>
              <Input
                className="hide-arrows"
                id="edit-kulfaTotal"
                type="number"
                {...register("KulfaTotal")}
                aria-invalid={!!errors.KulfaTotal}
              />
            </Field>
            <Field className="relative flex-1">
              <FieldLabel htmlFor="edit-kulfaEhala">كلفة الاحالة</FieldLabel>
              <Input
                className="hide-arrows"
                id="edit-kulfaEhala"
                type="number"
                {...register("txtehala")}
                aria-invalid={!!errors.txtehala}
              />
            </Field>
          </div>

          <div className="flex">
            <Field className="relative w-full">
              <FieldLabel htmlFor="edit-companyName">اسم الشركة</FieldLabel>
              <Input
                id="edit-companyName"
                type="text"
                {...register("txtcompany")}
                aria-invalid={!!errors.txtcompany}
              />
            </Field>
          </div>

          <div className="flex items-center gap-x-5">
            <Field className="relative flex-1">
              <FieldLabel htmlFor="edit-contractNo">رقم العقد</FieldLabel>
              <Input
                className="hide-arrows"
                id="edit-contractNo"
                type="number"
                {...register("txtakedNumber")}
                aria-invalid={!!errors.txtakedNumber}
              />
            </Field>
            <Field className="relative flex-1">
              <FieldLabel htmlFor="edit-contractDate">تاريخ العقد</FieldLabel>
              <Input
                id="edit-contractDate"
                type="date"
                {...register("dtakedDate")}
                aria-invalid={!!errors.dtakedDate}
              />
            </Field>
            <Field className="relative flex-1">
              <FieldLabel htmlFor="edit-mubashraDate">
                تاريخ المباشرة
              </FieldLabel>
              <Input
                id="edit-mubashraDate"
                type="date"
                {...register("txtMobashraDate")}
                aria-invalid={!!errors.txtMobashraDate}
              />
            </Field>
          </div>

          <div className="flex">
            <Field className="relative w-full">
              <FieldLabel htmlFor="edit-contractName">اسم العقد</FieldLabel>
              <Input
                id="edit-contractName"
                type="text"
                {...register("txtContractName")}
                aria-invalid={!!errors.txtContractName}
              />
            </Field>
          </div>

          <div className="flex">
            <Field className="w-full relative">
              <FieldLabel htmlFor="edit-notes">الملاحظات</FieldLabel>
              <Textarea
                id="edit-notes"
                {...register("txtnotes")}
                aria-invalid={!!errors.txtnotes}
              />
            </Field>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              إلغاء
            </Button>
            <Button type="submit">حفظ التعديلات</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
