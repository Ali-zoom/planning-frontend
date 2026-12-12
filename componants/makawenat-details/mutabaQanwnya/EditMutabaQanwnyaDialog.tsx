"use client";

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
import {
  AddMotabaaQanwnySchema,
  AddMotabaaQanwnyType,
  molhekTypes,
} from "@/lib/validation/zod-schema";
import { Field, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { useEffect, useState } from "react";

// Use your existing schema

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  data: AddMotabaaQanwnyType | null;
  onSave: (data: AddMotabaaQanwnyType) => void;
}

export function EditMutabaQanwnyaDialog({
  open,
  onOpenChange,
  data,
  onSave,
}: Props) {
  const {
    register: editMutabaQanwnyaRegister,
    handleSubmit: editMutabaQanwnyaSubmit,
    reset: editMutabaQanwnyaReset,
    getValues: editMutabaQanwnyaGetValues,
    formState: { errors: editMutabaQanwnyaErrors },
  } = useForm<AddMotabaaQanwnyType>({
    resolver: zodResolver(AddMotabaaQanwnySchema),
    mode: "onChange",
    defaultValues: {},
  });

  // Fill the form with the selected row each time the dialog opens
  useEffect(() => {
    if (open && data) editMutabaQanwnyaReset(data);
  }, [open, data, editMutabaQanwnyaReset]);

  const onInvalidQanwnya = (errors: FieldErrors<AddMotabaaQanwnyType>) => {
    console.log("Validation errors:", errors);

    Object.entries(errors).forEach(([field, error]) => {
      console.log(`${field}: ${error?.message}`);
    });
  };

  const handleSave = (values: AddMotabaaQanwnyType) => {
    onSave(values);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>تعديل متابعة قانونية</DialogTitle>
          <DialogDescription>أدخل معلومات المتابعة القانونية</DialogDescription>
        </DialogHeader>

        <form
          onSubmit={editMutabaQanwnyaSubmit(handleSave, onInvalidQanwnya)}
          className="space-y-4"
        >
          {/* //Mulhaek */}
          <div className="flex  w-full ">
            <Field className="relative">
              <FieldLabel htmlFor="txtMulhekNameedit">
                اسم ملحق العقد
              </FieldLabel>

              <Combobox
                items={molhekTypes}
                defaultValue={data?.txtMulhekName ?? ""}
              >
                <ComboboxInput
                  placeholder="اختر اسم ملحق العقد"
                  {...editMutabaQanwnyaRegister("txtMulhekName")}
                  aria-invalid={!!editMutabaQanwnyaErrors.txtMulhekName}
                />
                <ComboboxContent>
                  <ComboboxEmpty>العنصر غير موجود.</ComboboxEmpty>
                  <ComboboxList>
                    {(item) => (
                      <ComboboxItem key={item} value={item}>
                        {item}
                      </ComboboxItem>
                    )}
                  </ComboboxList>
                </ComboboxContent>
              </Combobox>
            </Field>
          </div>

          {/* //book data and number  */}
          <div className="flex items-center gap-x-5">
            <Field className="relative">
              <FieldLabel htmlFor="txtBookNumbere">رقم الكتاب</FieldLabel>
              <Input
                type="text"
                className=""
                id="txtBookNumbere"
                placeholder="رقم الكتاب"
                {...editMutabaQanwnyaRegister("txtBookNumber")}
                aria-invalid={!!editMutabaQanwnyaErrors.txtBookNumber}
              />
            </Field>

            <Field className="relative">
              <FieldLabel htmlFor="dtBookDate1e">تاريخ الكتاب</FieldLabel>
              <Input
                type="date"
                className=""
                id="dtBookDate1e"
                placeholder="تاريخ الكتاب"
                {...editMutabaQanwnyaRegister("dtBookDate")}
                aria-invalid={!!editMutabaQanwnyaErrors.dtBookDate}
              />
            </Field>
          </div>

          {/* //Mableg */}
          <div className="flex items-center gap-x-5 ">
            <Field className="relative">
              <FieldLabel htmlFor="txtMablage">مبلغ الحذف</FieldLabel>
              <Input
                type="number"
                className="hide-arrows"
                id="txtMablage"
                placeholder="مبلغ الحذف  "
                {...editMutabaQanwnyaRegister("txtMablag")}
                aria-invalid={!!editMutabaQanwnyaErrors.txtMablag}
              />
            </Field>

            <Field className="relative">
              <FieldLabel htmlFor="txtMablagEstehdathe">
                مبلغ الاستحداث
              </FieldLabel>
              <Input
                className="hide-arrows"
                id="txtMablagEstehdathe"
                type="number"
                placeholder="مبلغ الاستحداث"
                {...editMutabaQanwnyaRegister("txtMablagEstehdath")}
                aria-invalid={!!editMutabaQanwnyaErrors.txtMablagEstehdath}
              />
            </Field>

            <Field className="relative">
              <FieldLabel htmlFor="txtModae">المدة </FieldLabel>
              <Input
                className="hide-arrows"
                id="txtModae"
                type="number"
                placeholder="المدة"
                {...editMutabaQanwnyaRegister("txtModa")}
                aria-invalid={!!editMutabaQanwnyaErrors.txtModa}
              />
            </Field>
          </div>

          {/* //note */}
          <div className="flex">
            <Field className="w-full relative">
              <FieldLabel htmlFor="txtnotes">الملاحظات </FieldLabel>

              <Textarea
                id="txtnotes"
                placeholder="الملاحظات "
                {...editMutabaQanwnyaRegister("txtnotes")}
                aria-invalid={!!editMutabaQanwnyaErrors.txtnotes}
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

            <Button
              type="button"
              onClick={editMutabaQanwnyaSubmit(handleSave, onInvalidQanwnya)}
            >
              حفظ{" "}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
