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
  AddMotabaaQanwnySchema,
  AddMotabaaQanwnyType,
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

// Use your existing schema

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (data: AddMotabaaMalyaType) => void;
}

export function AddMutabaMalyaDialog({ open, onOpenChange, onAdd }: Props) {
  const {
    register: addMutabaMalyaRegister,
    handleSubmit: addMutabaMalyaSubmit,
    reset: addMutabaMalyaReset,
    getValues: addMutabaMalyaGetValues,
    formState: { errors: addMutabaMalyaErrors },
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
  const handleAddMalya = (data: AddMotabaaMalyaType) => {
    onAdd(data);
    addMutabaMalyaReset();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>إضافة متابعة مالية</DialogTitle>
          <DialogDescription>أدخل معلومات المتابعة المالية</DialogDescription>
        </DialogHeader>

        <form
          onSubmit={addMutabaMalyaSubmit(handleAddMalya, onInvalidMalya)}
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
                {...addMutabaMalyaRegister("SanadNumber")}
                aria-invalid={!!addMutabaMalyaErrors.SanadNumber}
              />
            </Field>

            <Field className="relative">
              <FieldLabel htmlFor="SanadDate">تاريخ السند</FieldLabel>
              <Input
                type="date"
                className=""
                id="SanadDate"
                placeholder="تاريخ السند"
                {...addMutabaMalyaRegister("SanadDate")}
                aria-invalid={!!addMutabaMalyaErrors.SanadDate}
              />
            </Field>
          </div>

          {/* //sanad type */}
          <div className="flex  items-center gap-x-5">
            <Field className="relative">
              <FieldLabel htmlFor="SanadType">نوع السند</FieldLabel>

              <Combobox items={sanadTypes}>
                <ComboboxInput
                  placeholder="اختر نوع السند"
                  {...addMutabaMalyaRegister("SanadType")}
                  aria-invalid={!!addMutabaMalyaErrors.SanadType}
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
                {...addMutabaMalyaRegister("MablagMasrof")}
                aria-invalid={!!addMutabaMalyaErrors.MablagMasrof}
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
                {...addMutabaMalyaRegister("notes")}
                aria-invalid={!!addMutabaMalyaErrors.notes}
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
              onClick={addMutabaMalyaSubmit(handleAddMalya, onInvalidMalya)}
            >
              إضافة{" "}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
