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

// Use your existing schema

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (data: AddMotabaaQanwnyType) => void;
}

export function AddMutabaQanwnyaDialog({ open, onOpenChange, onAdd }: Props) {
  const {
    register: addMutabaQanwnyaRegister,
    handleSubmit: addMutabaQanwnyaSubmit,
    reset: addMutabaQanwnyaReset,
    getValues: addMutabaQanwnyaGetValues,
    formState: { errors: addMutabaQanwnyaErrors },
  } = useForm<AddMotabaaQanwnyType>({
    resolver: zodResolver(AddMotabaaQanwnySchema),
    mode: "onChange",
    defaultValues: {},
  });

  const onInvalidQanwnya = (errors: FieldErrors<AddMotabaaQanwnyType>) => {
    console.log("Validation errors:", errors);

    Object.entries(errors).forEach(([field, error]) => {
      console.log(`${field}: ${error?.message}`);
    });
  };
  const handleAdd = (data: AddMotabaaQanwnyType) => {
    onAdd(data);
    addMutabaQanwnyaReset();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>إضافة متابعة قانونية</DialogTitle>
          <DialogDescription>أدخل معلومات المتابعة القانونية</DialogDescription>
        </DialogHeader>

        <form
          onSubmit={addMutabaQanwnyaSubmit(handleAdd, onInvalidQanwnya)}
          className="space-y-4"
        >
          {/* //Mulhaek */}
          <div className="flex  w-full ">
            <Field className="relative">
              <FieldLabel htmlFor="txtMulhekName">اسم ملحق العقد</FieldLabel>

              <Combobox items={molhekTypes}>
                <ComboboxInput
                  placeholder="اختر اسم ملحق العقد"
                  {...addMutabaQanwnyaRegister("txtMulhekName")}
                  aria-invalid={!!addMutabaQanwnyaErrors.txtMulhekName}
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
              <FieldLabel htmlFor="txtBookNumber">رقم الكتاب</FieldLabel>
              <Input
                type="text"
                className=""
                id="txtBookNumber"
                placeholder="رقم الكتاب"
                {...addMutabaQanwnyaRegister("txtBookNumber")}
                aria-invalid={!!addMutabaQanwnyaErrors.txtBookNumber}
              />
            </Field>

            <Field className="relative">
              <FieldLabel htmlFor="dtBookDate1">تاريخ الكتاب</FieldLabel>
              <Input
                type="date"
                className=""
                id="dtBookDate1"
                placeholder="تاريخ الكتاب"
                {...addMutabaQanwnyaRegister("dtBookDate")}
                aria-invalid={!!addMutabaQanwnyaErrors.dtBookDate}
              />
            </Field>
          </div>

          {/* //Mableg */}
          <div className="flex items-center gap-x-5 ">
            <Field className="relative">
              <FieldLabel htmlFor="txtMablag">مبلغ الحذف</FieldLabel>
              <Input
                type="number"
                className="hide-arrows"
                id="txtMablag"
                placeholder="مبلغ الحذف  "
                {...addMutabaQanwnyaRegister("txtMablag")}
                aria-invalid={!!addMutabaQanwnyaErrors.txtMablag}
              />
            </Field>

            <Field className="relative">
              <FieldLabel htmlFor="txtMablagEstehdath">
                مبلغ الاستحداث
              </FieldLabel>
              <Input
                className="hide-arrows"
                id="txtMablagEstehdath"
                type="number"
                placeholder="مبلغ الاستحداث"
                {...addMutabaQanwnyaRegister("txtMablagEstehdath")}
                aria-invalid={!!addMutabaQanwnyaErrors.txtMablagEstehdath}
              />
            </Field>

            <Field className="relative">
              <FieldLabel htmlFor="txtModa">المدة </FieldLabel>
              <Input
                className="hide-arrows"
                id="txtModa"
                type="number"
                placeholder="المدة"
                {...addMutabaQanwnyaRegister("txtModa")}
                aria-invalid={!!addMutabaQanwnyaErrors.txtModa}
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
                {...addMutabaQanwnyaRegister("txtnotes")}
                aria-invalid={!!addMutabaQanwnyaErrors.txtnotes}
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
              onClick={addMutabaQanwnyaSubmit(handleAdd, onInvalidQanwnya)}
            >
              إضافة{" "}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
