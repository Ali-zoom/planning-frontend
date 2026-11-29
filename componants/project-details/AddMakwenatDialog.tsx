"use client";

import { FieldErrors, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  EditMakwenatData,
  EditMakwenatSchema,
} from "@/lib/validation/zod-schema";
import { Field, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

// Use your existing schema

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (data: EditMakwenatData) => void;
}

export function AddMakwenatDialog({ open, onOpenChange, onAdd }: Props) {
  const {
    register: editMakwenatRegister,
    handleSubmit: editMakawenatSubmit,
    reset: editMakwenatReset,
    formState: { errors: editMakawenatError },
  } = useForm<EditMakwenatData>({
    resolver: zodResolver(EditMakwenatSchema),
    mode: "onChange",
    defaultValues: {},
  });

  const onInvalidsub = (errors: FieldErrors<EditMakwenatData>) => {
    console.log("Validation errors:", errors);

    Object.entries(errors).forEach(([field, error]) => {
      console.log(`${field}: ${error?.message}`);
    });
  };
  const handleAdd = (data: EditMakwenatData) => {
    onAdd(data);
    editMakwenatReset();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>إضافة مكون جديد</DialogTitle>
          <DialogDescription>أدخل معلومات المكون الجديد</DialogDescription>
        </DialogHeader>

        <form
          onSubmit={editMakawenatSubmit(handleAdd, onInvalidsub)}
          className="space-y-4"
        >
          {/* //mukawen name */}
          <div className="flex">
            <Field className="w-full relative">
              <FieldLabel htmlFor="mukawenName">اسم المكون</FieldLabel>

              <Textarea
                id="mukawenName"
                placeholder="اسم المكون"
                {...editMakwenatRegister("mukwenName")}
                aria-invalid={!!editMakawenatError.mukwenName}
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
                {...editMakwenatRegister("KulfaTotal")}
                aria-invalid={!!editMakawenatError.KulfaTotal}
              />
            </Field>
            <Field className="relative">
              <FieldLabel htmlFor="kulfaEhala">كلفة الاحالة</FieldLabel>
              <Input
                className="hide-arrows"
                id="kulfaEhala"
                type="number"
                placeholder="كلفة الاحالة"
                {...editMakwenatRegister("txtehala")}
                aria-invalid={!!editMakawenatError.txtehala}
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
                {...editMakwenatRegister("txtcompany")}
                aria-invalid={!!editMakawenatError.txtcompany}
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
                {...editMakwenatRegister("txtakedNumber")}
                aria-invalid={!!editMakawenatError.txtakedNumber}
              />
            </Field>
            <Field className="relative">
              <FieldLabel htmlFor="contractDate"> تاريخ العقد</FieldLabel>
              <Input
                id="contractDate"
                type="date"
                placeholder="تاريخ العقد"
                {...editMakwenatRegister("dtakedDate")}
                aria-invalid={!!editMakawenatError.dtakedDate}
              />
            </Field>

            <Field className="relative">
              <FieldLabel htmlFor="mubashraDate"> تاريخ المباشرة</FieldLabel>
              <Input
                id="mubashraDate"
                type="date"
                placeholder="تاريخ المباشرة"
                {...editMakwenatRegister("txtMobashraDate")}
                aria-invalid={!!editMakawenatError.txtMobashraDate}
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
                {...editMakwenatRegister("txtContractName")}
                aria-invalid={!!editMakawenatError.txtContractName}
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
                {...editMakwenatRegister("txtnotes")}
                aria-invalid={!!editMakawenatError.txtnotes}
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
