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
  AddMotabaaFanyaSchema,
  AddMotabaaFanyaType,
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
  data: AddMotabaaFanyaType | null;
  onSave: (data: AddMotabaaFanyaType) => void;
}

export function EditMutabaFanyaDialog({
  open,
  onOpenChange,
  data,
  onSave,
}: Props) {
  const {
    register: editMutabaFanyaRegister,
    handleSubmit: editMutabaFanyaSubmit,
    reset: editMutabaFanyaReset,
    getValues: editMutabaFanyaGetValues,
    formState: { errors: editMutabaFanyaErrors },
  } = useForm<AddMotabaaFanyaType>({
    resolver: zodResolver(AddMotabaaFanyaSchema),
    mode: "onChange",
    defaultValues: {
      engazMokhatat: "100",
     
    },
  });

  // Fill the form with the selected row each time the dialog opens
  useEffect(() => {
    if (open && data) editMutabaFanyaReset(data);
  }, [open, data, editMutabaFanyaReset]);

  const onInvalidFanya = (errors: FieldErrors<AddMotabaaFanyaType>) => {
    console.log("Validation errors:", errors);

    Object.entries(errors).forEach(([field, error]) => {
      console.log(`${field}: ${error?.message}`);
    });
  };

  const handleSave = (values: AddMotabaaFanyaType) => {
    onSave(values);
    onOpenChange(false);
  };

  const projectStatusEdit = [
    "متوقف",
    "مستمر",
    "متلكأ",
    "منجز",
    "مستلم اولي",
    "مستلم اولي جزئي",
    "مستلم اولي كلي",
    "مستلم كلي",
    "مستلم نهائي",
    "مستلم نهائي جزئي",
    "مستلم نهائي كلي",
    "عقد تسوية",
    "تصفية حساب",
    "سحب عمل",
    "انهاء مقاولة",
    "ملحق سحب عمل",
  ] as const;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>إضافة متابعة فنية</DialogTitle>
          <DialogDescription>
            أدخل معلومات المتابعة الفنية الجديدة
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={editMutabaFanyaSubmit(handleSave, onInvalidFanya)}
          className="space-y-4"
        >
          {/* //book data and number  */}
          <div className="flex items-center gap-x-5">
            <Field className="relative">
              <FieldLabel htmlFor="editbookNumber">رقم الكتاب</FieldLabel>
              <Input
                type="text"
                className=""
                id="editbookNumber"
                placeholder="رقم الكتاب"
                {...editMutabaFanyaRegister("bookNumber")}
                aria-invalid={!!editMutabaFanyaErrors.bookNumber}
              />
            </Field>

            <Field className="relative">
              <FieldLabel htmlFor="editbookDate">تاريخ الكتاب</FieldLabel>
              <Input
                type="date"
                className=""
                id="editbookDate"
                placeholder="تاريخ الكتاب"
                {...editMutabaFanyaRegister("bookDate")}
                aria-invalid={!!editMutabaFanyaErrors.bookDate}
              />
            </Field>
          </div>

          {/* //mokef */}
          <div className="flex  items-center gap-x-5 ">
            <Field className="relative">
              <FieldLabel htmlFor="mokefedit"> موقف المشروع</FieldLabel>

              <Combobox items={projectStatusEdit} defaultValue={data?.mokef || ""}>
                <ComboboxInput
                  placeholder="اختر موقف المشروع"
                  {...editMutabaFanyaRegister("mokef")}
                  aria-invalid={!!editMutabaFanyaErrors.mokef}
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
              <FieldLabel htmlFor="edittxtEstelamDate">
                تاريخ الاستلام
              </FieldLabel>
              <Input
                type="date"
                className=""
                id="edittxtEstelamDate"
                placeholder="تاريخ الاستلام"
                {...editMutabaFanyaRegister("txtEstelamDate")}
                aria-invalid={!!editMutabaFanyaErrors.txtEstelamDate}
              />
            </Field>
          </div>

          {/* //nesab injaz */}
          <div className="flex items-center gap-x-5 ">
            <Field className="relative">
              <FieldLabel htmlFor="engazMokhatat">
                نسبة الانجاز المخطط
              </FieldLabel>
              <Input
                type="number"
                className="hide-arrows"
                id="editengazMokhatat"
                placeholder="نسبة الانجاز المخطط  "
                {...editMutabaFanyaRegister("engazMokhatat")}
                aria-invalid={!!editMutabaFanyaErrors.engazMokhatat}
              />
            </Field>

            <Field className="relative">
              <FieldLabel htmlFor="editengazFany">
                نسبة الانجاز الفني
              </FieldLabel>
              <Input
                className="hide-arrows"
                id="editengazFany"
                type="number"
                placeholder="نسبة الانجاز الفني  "
                {...editMutabaFanyaRegister("engazFany")}
                aria-invalid={!!editMutabaFanyaErrors.engazFany}
              />
            </Field>

            <Field className="relative">
              <FieldLabel htmlFor="editnesbatEnheraf">نسبة الانحراف</FieldLabel>
              <Input
                className="hide-arrows"
                id="editnesbatEnheraf"
                type="number"
                placeholder="نسبة الانحراف  "
                {...editMutabaFanyaRegister("nesbatEnheraf")}
                aria-invalid={!!editMutabaFanyaErrors.nesbatEnheraf}
              />
            </Field>
          </div>

          {/* //note */}
          <div className="flex">
            <Field className="w-full relative">
              <FieldLabel htmlFor="editnotes">الملاحظات </FieldLabel>

              <Textarea
                id="editnotes"
                placeholder="الملاحظات "
                {...editMutabaFanyaRegister("notes")}
                aria-invalid={!!editMutabaFanyaErrors.notes}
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

            <Button type="submit">حفظ </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
