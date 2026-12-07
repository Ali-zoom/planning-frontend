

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
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox";

// Use your existing schema

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (data: AddMotabaaFanyaType) => void;
}

export function AddMutabaFanyaDialog({
  open,
  onOpenChange,
  onAdd,
}: Props) {
  const {
    register: addMutabaFanyaRegister,
    handleSubmit: addMutabaFanyaSubmit,
    reset: addMutabaFanyaReset,
    getValues: addMutabaFanyaGetValues,
    formState: { errors: addMutabaFanyaErrors },
  } = useForm<AddMotabaaFanyaType>({
    resolver: zodResolver(AddMotabaaFanyaSchema),
    mode: "onChange",
    defaultValues: {
      engazMokhatat:"100",
    },
  });

  const onInvalidFanya = (errors: FieldErrors<AddMotabaaFanyaType>) => {
    console.log("Validation errors:", errors);

    Object.entries(errors).forEach(([field, error]) => {
      console.log(`${field}: ${error?.message}`);
    });
  };
  const handleAdd = (data: AddMotabaaFanyaType) => {
    onAdd(data);
    addMutabaFanyaReset();
    onOpenChange(false);
  };

  const projectStatus = [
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
          <DialogDescription>أدخل معلومات المتابعة الفنية الجديدة</DialogDescription>
        </DialogHeader>

        <form
          onSubmit={addMutabaFanyaSubmit(handleAdd, onInvalidFanya)}
          className="space-y-4"
        >
          {/* //book data and number  */}
          <div className="flex items-center gap-x-5">


<Field className="relative">
              <FieldLabel htmlFor="engazMokhatat">رقم الكتاب</FieldLabel>
              <Input
              type="text"
                className=""
                id="bookNumber"
               
                placeholder="رقم الكتاب"
                {...addMutabaFanyaRegister("bookNumber")}
                aria-invalid={!!addMutabaFanyaErrors.bookNumber}
              />
            </Field>


            <Field className="relative">
              <FieldLabel htmlFor="bookDate">تاريخ الكتاب</FieldLabel>
              <Input
              type="date"
                className=""
                id="bookDate"
               
                placeholder="تاريخ الكتاب"
                {...addMutabaFanyaRegister("bookDate")}
                aria-invalid={!!addMutabaFanyaErrors.bookDate}
              />
            </Field>


         


           
          </div>

          {/* //mokef */}
          <div className="flex  items-center gap-x-5 ">
            <Field className="relative">
              <FieldLabel htmlFor="kulfaKulea"> موقف المشروع</FieldLabel>
              

              <Combobox items={projectStatus}>
      <ComboboxInput placeholder="اختر موقف المشروع"  {...addMutabaFanyaRegister("mokef")}  aria-invalid={!!addMutabaFanyaErrors.mokef} />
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
              <FieldLabel htmlFor="txtEstelamDate">تاريخ الاستلام</FieldLabel>
              <Input
              type="date"
                className=""
                id="txtEstelamDate"
               
               placeholder="تاريخ الاستلام"
                {...addMutabaFanyaRegister("txtEstelamDate")}
                aria-invalid={!!addMutabaFanyaErrors.txtEstelamDate}
              />
            </Field>
          </div>

          {/* //nesab injaz */}
          <div className="flex items-center gap-x-5 ">
            <Field className="relative">
              <FieldLabel htmlFor="engazMokhatat">نسبة الانجاز المخطط</FieldLabel>
              <Input
              type="number"
                className="hide-arrows"
                id="engazMokhatat"
               
                placeholder="نسبة الانجاز المخطط  "
                {...addMutabaFanyaRegister("engazMokhatat")}
                aria-invalid={!!addMutabaFanyaErrors.engazMokhatat}
              />
            </Field>

               <Field className="relative">
              <FieldLabel htmlFor="engazFany">نسبة الانجاز الفني</FieldLabel>
              <Input
                className="hide-arrows"
                id="engazFany"
                type="number"
                placeholder="نسبة الانجاز الفني  "
                {...addMutabaFanyaRegister("engazFany")}
                aria-invalid={!!addMutabaFanyaErrors.engazFany}
              />
            </Field>


                <Field className="relative">
              <FieldLabel htmlFor="nesbatEnheraf">نسبة الانحراف</FieldLabel>
              <Input
                className="hide-arrows"
                id="nesbatEnheraf"
                type="number"
                placeholder="نسبة الانحراف  "
                {...addMutabaFanyaRegister("nesbatEnheraf")}
                aria-invalid={!!addMutabaFanyaErrors.nesbatEnheraf}
              />
            </Field>
          </div>

        

          {/* //note */}
          <div className="flex">
            <Field className="w-full relative">
              <FieldLabel htmlFor="notes">الملاحظات </FieldLabel>

              <Textarea
                id="notes"
                placeholder="الملاحظات "
                {...addMutabaFanyaRegister("notes")}
                aria-invalid={!!addMutabaFanyaErrors.notes}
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

            <Button type="submit">إضافة </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
