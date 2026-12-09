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
import { AddMotabaaQanwnyType, MakawenatType } from "@/lib/validation/zod-schema";
import { DeleteIcon, Edit, PlusCircleIcon, Trash } from "lucide-react";
import React, { useState } from "react";
import { Control, Controller, useFieldArray } from "react-hook-form";
import { AddMutabaQanwnyaDialog } from "./AddMutabaQanwnyaDialog";
import { EditMutabaQanwnyaDialog } from "./EditMutabaQanwnyaDialog";

type Props = {
  control: Control<MakawenatType>;
};

const MutabaQanwnyaTable = ({ control }: Props) => {
  const {
    fields: motabaaQanwnyaFields,
    remove: removeMotabaaQanwnya,
    append: appendMotabaaQanwnya,
    update: updateMotabaaQanwnya,
  } = useFieldArray({
    control,
    name: "motabaa_Qanwn",
  });

  const [openMutabaQanwnyaDialog, setOpenMutabaQanwnyaDialog] = useState(false);


  
      const [openEditQanwnya, setOpenEditQanwnya] = useState(false);
      const [editingIndexQanwnya, setEditingIndexQanwnya] = useState<number | null>(null);
      const [editingDataQanwnya, setEditingDataQanwnya] = useState<AddMotabaaQanwnyType | null>(null);

        //editin functions
        const handleEditClickQanwnya = (index: number) => {
          const rowData = motabaaQanwnyaFields[index];
          if (!rowData) return;
      
          setEditingIndexQanwnya(index);
          setEditingDataQanwnya({
            ...rowData,
           
          });
          setOpenEditQanwnya(true);
        };
      
        const handleEditSaveQanwnya = (data: AddMotabaaQanwnyType) => {
          if (editingIndexQanwnya !== null) {
            updateMotabaaQanwnya(editingIndexQanwnya, {
              ...data,
              txtMablag: data.txtMablag ?? "",
              txtModa: data.txtModa ?? "",
              txtnotes: data.txtnotes ?? "",
              txtMablagEstehdath: data.txtMablagEstehdath ?? "",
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
          {motabaaQanwnyaFields.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={5}
                className="text-center text-muted-foreground"
              >
                لاتوجد بيانات متابعة قانونية.{" "}
              </TableCell>
            </TableRow>
          ) : (
            motabaaQanwnyaFields.map((field, index) => (
              <TableRow className="text-center" key={field.id}>
                <TableCell>{index + 1}</TableCell>

                <TableCell className="">
                  <Controller
                    control={control}
                    name={`motabaa_Qanwn.${index}.txtBookNumber`}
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
                    name={`motabaa_Qanwn.${index}.dtBookDate`}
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
                    name={`motabaa_Qanwn.${index}.txtMulhekName`}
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
                       onClick={() => handleEditClickQanwnya(index)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="destructive"
                    onClick={() => removeMotabaaQanwnya(index)}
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
        onClick={() => setOpenMutabaQanwnyaDialog(true)}
      >
        <PlusCircleIcon />
      </Button>

      <AddMutabaQanwnyaDialog
        open={openMutabaQanwnyaDialog}
        onOpenChange={setOpenMutabaQanwnyaDialog}
        onAdd={(data) =>
          appendMotabaaQanwnya({
            ...data,
            txtMablag: data.txtMablag ?? "",
            txtModa: data.txtModa ?? "",
            txtnotes: data.txtnotes ?? "",
            txtMablagEstehdath: data.txtMablagEstehdath ?? "",
           
          })
        }
      />

       <EditMutabaQanwnyaDialog
                        open={openEditQanwnya}
                        onOpenChange={setOpenEditQanwnya}
                        data={editingDataQanwnya}
                        onSave={handleEditSaveQanwnya}
                      />
    </div>
  );
};

export default MutabaQanwnyaTable;
