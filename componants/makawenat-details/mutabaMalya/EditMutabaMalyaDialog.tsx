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
  AddMotabaaMalyaType,
  AddMotabaaMalySchema,
  sanadTypes,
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
import { useEffect } from "react";

// Use your existing schema

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  data: AddMotabaaMalyaType | null;
  onSave: (data: AddMotabaaMalyaType) => void;
}

export function EditMutabaMalyaDialog({
  open,
  onOpenChange,
  data,
  onSave,
}: Props) {
  const {
    register: editMutabaMalyaRegister,
    handleSubmit: editMutabaMalyaSubmit,
    reset: editMutabaMalyaReset,
    getValues: editMutabaMalyaGetValues,
    formState: { errors: editMutabaMalyaErrors },
  } = useForm<AddMotabaaMalyaType>({
    resolver: zodResolver(AddMotabaaMalySchema),
    mode: "onChange",
    defaultValues: {},
  });

  const onInvalidMalya = (errors: FieldErrors<AddMotabaaMalyaType>) => {
    console.log("Validation errors:", errors);

    Object.entries(errors).forEach(([field, error]) => {
      console.log(`${field}: ${error?.message}`);
    });
  };
  const handleSaveMalya = (data: AddMotabaaMalyaType) => {
    onSave(data);
    editMutabaMalyaReset();
    onOpenChange(false);
  };

  // Fill the form with the selected row each time the dialog opens
  useEffect(() => {
    if (open && data) editMutabaMalyaReset(data);
  }, [open, data, editMutabaMalyaReset]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>إضافة متابعة مالية</DialogTitle>
          <DialogDescription>أدخل معلومات المتابعة المالية</DialogDescription>
        </DialogHeader>

        <form
          onSubmit={editMutabaMalyaSubmit(handleSaveMalya, onInvalidMalya)}
          className="space-y-4"
        >
          {/* //book data and number  */}
          <div className="flex items-center gap-x-5">
            <Field className="relative">
              <FieldLabel htmlFor="SanadNumber">رقم السند</FieldLabel>
              <Input
                type="text"
                className=""
                id="SanadNumber"
                placeholder="رقم السند"
                {...editMutabaMalyaRegister("SanadNumber")}
                aria-invalid={!!editMutabaMalyaErrors.SanadNumber}
              />
            </Field>

            <Field className="relative">
              <FieldLabel htmlFor="SanadDate">تاريخ السند</FieldLabel>
              <Input
                type="date"
                className=""
                id="SanadDate"
                placeholder="تاريخ السند"
                {...editMutabaMalyaRegister("SanadDate")}
                aria-invalid={!!editMutabaMalyaErrors.SanadDate}
              />
            </Field>
          </div>

          {/* //sanad type */}
          <div className="flex  items-center gap-x-5">
            <Field className="relative">
              <FieldLabel htmlFor="SanadType">نوع السند</FieldLabel>

              <Combobox items={sanadTypes} defaultValue={data?.SanadType || ""}>
                <ComboboxInput
                  placeholder="اختر نوع السند"
                  {...editMutabaMalyaRegister("SanadType")}
                  aria-invalid={!!editMutabaMalyaErrors.SanadType}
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

            <Field className="relative">
              <FieldLabel htmlFor="MablagMasrof">المبلغ المصروف </FieldLabel>
              <Input
                type="number"
                className="hide-arrows"
                id="MablagMasrof"
                placeholder="المبلغ المصروف  "
                {...editMutabaMalyaRegister("MablagMasrof")}
                aria-invalid={!!editMutabaMalyaErrors.MablagMasrof}
              />
            </Field>
          </div>

          {/* //note */}
          <div className="flex">
            <Field className="w-full relative">
              <FieldLabel htmlFor="txtnotes33">الملاحظات </FieldLabel>

              <Textarea
                id="txtnotes33"
                placeholder="الملاحظات "
                {...editMutabaMalyaRegister("notes")}
                aria-invalid={!!editMutabaMalyaErrors.notes}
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
              onClick={editMutabaMalyaSubmit(handleSaveMalya, onInvalidMalya)}
            >
              حفظ{" "}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
