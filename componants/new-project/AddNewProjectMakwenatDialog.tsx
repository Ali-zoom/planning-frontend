"use client";

import { FieldErrors, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { nullable, z } from "zod";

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
  AddMakawenatData,
  AddMakwenatSchema,
  makwenatSchema,
} from "@/lib/validation/zod-schema";
import { Field, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

// Use your existing schema

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (data: AddMakawenatData) => void;
}

export function AddNewProjectMakwenatDialog({
  open,
  onOpenChange,
  onAdd,
}: Props) {
  const {
    register: addMakwenatRegister,
    handleSubmit: addMakwenatSubmit,
    reset: addMakwenatReset,
    formState: { errors: addMakwenatErrors },
  } = useForm<AddMakawenatData>({
    resolver: zodResolver(AddMakwenatSchema),
    mode: "onChange",
    defaultValues: {
      mukwenName: "",
      txtMobashraDate: null,
      txtehala: "",
      dtakedDate: null,
    },
  });

  const onInvalidsub = (errors: FieldErrors<AddMakawenatData>) => {
    console.log("Validation errors:", errors);

    Object.entries(errors).forEach(([field, error]) => {
      console.log(`${field}: ${error?.message}`);
    });
  };
  const handleAdd = (data: AddMakawenatData) => {
    onAdd(data);
    addMakwenatReset();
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
          onSubmit={addMakwenatSubmit(handleAdd, onInvalidsub)}
          className="space-y-4"
        >
          {/* //mukawen name */}
          <div className="flex">
            <Field className="w-full relative">
              <FieldLabel htmlFor="mukawenName">اسم المكون</FieldLabel>

              <Textarea
                id="mukawenName"
                placeholder="اسم المكون"
                {...addMakwenatRegister("mukwenName")}
                aria-invalid={!!addMakwenatErrors.mukwenName}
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
                {...addMakwenatRegister("KulfaTotal")}
                aria-invalid={!!addMakwenatErrors.KulfaTotal}
              />
            </Field>
            <Field className="relative">
              <FieldLabel htmlFor="kulfaEhala">كلفة الاحالة</FieldLabel>
              <Input
                className="hide-arrows"
                id="kulfaEhala"
                type="number"
                placeholder="كلفة الاحالة"
                {...addMakwenatRegister("txtehala")}
                aria-invalid={!!addMakwenatErrors.txtehala}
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
                {...addMakwenatRegister("txtcompany")}
                aria-invalid={!!addMakwenatErrors.txtcompany}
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
                {...addMakwenatRegister("txtakedNumber")}
                aria-invalid={!!addMakwenatErrors.txtakedNumber}
              />
            </Field>
            <Field className="relative">
              <FieldLabel htmlFor="contractDate"> تاريخ العقد</FieldLabel>
              <Input
                id="contractDate"
                type="date"
                placeholder="تاريخ العقد"
                {...addMakwenatRegister("dtakedDate")}
                aria-invalid={!!addMakwenatErrors.dtakedDate}
              />
            </Field>

            <Field className="relative">
              <FieldLabel htmlFor="mubashraDate"> تاريخ المباشرة</FieldLabel>
              <Input
                id="mubashraDate"
                type="date"
                placeholder="تاريخ المباشرة"
                {...addMakwenatRegister("txtMobashraDate")}
                aria-invalid={!!addMakwenatErrors.txtMobashraDate}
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
                {...addMakwenatRegister("txtContractName")}
                aria-invalid={!!addMakwenatErrors.txtContractName}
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
                {...addMakwenatRegister("txtnotes")}
                aria-invalid={!!addMakwenatErrors.txtnotes}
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

            <Button type="submit">إضافة المكون</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
