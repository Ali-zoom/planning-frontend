"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AddMotabaaMalyaType,
  MakawenatType,
} from "@/lib/validation/zod-schema";
import { DeleteIcon, Edit, PlusCircleIcon, Trash } from "lucide-react";
import React, { useState } from "react";
import { Control, Controller, useFieldArray } from "react-hook-form";
import { AddMutabaMalyaDialog } from "./AddMutabaMalyaDialog";
import { EditMutabaMalyaDialog } from "./EditMutabaMalyaDialog";

type Props = {
  control: Control<MakawenatType>;
};

const MutabaMalyaTable = ({ control }: Props) => {
  const {
    fields: motabaaMalyaFields,
    remove: removeMotabaaMalya,
    append: appendMotabaaMalya,
    update: updateMotabaaMalya,
  } = useFieldArray({
    control,
    name: "motabaa_Maly",
  });

  const [openMutabaMalyaDialog, setOpenMutabaMalyaDialog] = useState(false);

  const [openEditMaliya, setOpenEditMaliya] = useState(false);
  const [editingIndexMaliya, setEditingIndexMaliya] = useState<number | null>(
    null,
  );
  const [editingDataMaliya, setEditingDataMaliya] =
    useState<AddMotabaaMalyaType | null>(null);

  //editin functions
  const handleEditClickMaliya = (index: number) => {
    const rowData = motabaaMalyaFields[index];
    if (!rowData) return;

    setEditingIndexMaliya(index);
    setEditingDataMaliya({
      SanadNumber: rowData.SanadNumber,
      SanadDate: rowData.SanadDate ?? "",
      SanadType: rowData.SanadType,
      MablagMasrof: rowData.MablagMasrof ?? "",
      notes: rowData.notes,
    });
    setOpenEditMaliya(true);
  };

  const handleEditSaveMaliya = (data: AddMotabaaMalyaType) => {
    if (editingIndexMaliya !== null) {
      updateMotabaaMalya(editingIndexMaliya, {
        ...data,
        notes: data.notes ?? undefined,
        SanadDate: data.SanadDate
          ? data.SanadDate.split("/").reverse().join("-")
          : undefined,
      });
    }
  };

  return (
    <div className="rounded-md border">
      <Table className="w-full">
        <TableHeader>
          <TableRow>
            <TableHead># </TableHead>
            <TableHead className="text-center">رقم الكتاب </TableHead>
            <TableHead className=" text-center">تاريخ الكتاب</TableHead>
            <TableHead className=" text-center">اسم ملحق العقد</TableHead>
            <TableHead className=" text-center">العمليات</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {motabaaMalyaFields.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={5}
                className="text-center text-muted-foreground"
              >
                لاتوجد بيانات متابعة مالية.
              </TableCell>
            </TableRow>
          ) : (
            motabaaMalyaFields.map((field, index) => (
              <TableRow className="text-center" key={field.id}>
                <TableCell>{index + 1}</TableCell>

                <TableCell className="">
                  <Controller
                    control={control}
                    name={`motabaa_Maly.${index}.SanadNumber`}
                    render={({ field: controllerField, fieldState }) => (
                      <Input
                        className="text-center"
                        readOnly
                        {...controllerField}
                        value={controllerField.value ?? ""}
                        aria-invalid={fieldState.invalid}
                      />
                    )}
                  />
                </TableCell>

                <TableCell className="">
                  <Controller
                    control={control}
                    name={`motabaa_Maly.${index}.SanadDate`}
                    render={({ field: controllerField, fieldState }) => (
                      <Input
                        type="text"
                        className="text-center"
                        readOnly
                        {...controllerField}
                        value={controllerField.value?.split("T")[0] ?? ""}
                        aria-invalid={fieldState.invalid}
                      />
                    )}
                  />
                </TableCell>

                <TableCell className="">
                  <Controller
                    control={control}
                    name={`motabaa_Maly.${index}.SanadType`}
                    render={({ field: controllerField, fieldState }) => (
                      <Input
                        className="text-center"
                        readOnly
                        {...controllerField}
                        value={controllerField.value ?? ""}
                        aria-invalid={fieldState.invalid}
                      />
                    )}
                  />
                </TableCell>

                <TableCell className="  flex items-center justify-center gap-x-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => handleEditClickMaliya(index)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="destructive"
                    onClick={() => removeMotabaaMalya(index)}
                  >
                    <Trash className="h-4 w-4" />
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
        onClick={() => setOpenMutabaMalyaDialog(true)}
      >
        <PlusCircleIcon />
      </Button>

      <AddMutabaMalyaDialog
        open={openMutabaMalyaDialog}
        onOpenChange={setOpenMutabaMalyaDialog}
        onAdd={(data) =>
          appendMotabaaMalya({
            ...data,
            SanadDate: data.SanadDate
              ? data.SanadDate.split("/").reverse().join("-")
              : "",
            notes: data.notes ?? undefined,
          })
        }
      />

      <EditMutabaMalyaDialog
        open={openEditMaliya}
        onOpenChange={setOpenEditMaliya}
        data={editingDataMaliya}
        onSave={handleEditSaveMaliya}
      />
    </div>
  );
};

export default MutabaMalyaTable;
