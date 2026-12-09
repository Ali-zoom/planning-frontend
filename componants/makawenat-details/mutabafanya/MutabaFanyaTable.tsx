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
import { AddMotabaaFanyaType, MakawenatType } from "@/lib/validation/zod-schema";
import { DeleteIcon, Edit, PlusCircleIcon, Trash } from "lucide-react";
import React, { useState } from "react";
import { Control, Controller, useFieldArray } from "react-hook-form";
import { AddMutabaFanyaDialog } from "./AddMutabaFanyaDialog";
import { EditMutabaFanyaDialog } from "./EditMutabaFanyaDialog";

type Props = {
  control: Control<MakawenatType>;
};

const MutabaFanyaTable = ({ control }: Props) => {
  const { fields: motabaaFanyaFields, remove: removeMotabaaFanya,append: appendMotabaaFanya,update } =
    useFieldArray({
      control,
      name: "motabaa_fanya",
    });

    const [openMutabaFnyaDialog, setOpenMutabaFnyaDialog] = useState(false);
      const [openEdit, setOpenEdit] = useState(false);
      const [editingIndex, setEditingIndex] = useState<number | null>(null);
      const [editingData, setEditingData] = useState<AddMotabaaFanyaType | null>(null);

        //editin functions
        const handleEditClick = (index: number) => {
          const rowData = motabaaFanyaFields[index];
          if (!rowData) return;
      
          setEditingIndex(index);
          setEditingData({
            ...rowData,
            bookNumber: rowData.bookNumber ?? "",
            bookDate: rowData.bookDate ?? "",
          });
          setOpenEdit(true);
        };
      
        const handleEditSave = (data: AddMotabaaFanyaType) => {
          if (editingIndex !== null) update(editingIndex, data);
        };
    

  return (
    <div className="rounded-md border">
      <Table className="w-full">
        <TableHeader>
          <TableRow>
            <TableHead># </TableHead>
            <TableHead className=" text-center">موقف المشروع</TableHead>
            <TableHead className="text-center">رقم الكتاب </TableHead>
            <TableHead className=" text-center">تاريخ الكتاب</TableHead>
            <TableHead className=" text-center">نسبة الانجاز الفني</TableHead>
                        <TableHead className=" text-center">نسبة  الانحراف</TableHead>

            <TableHead className=" text-center">العمليات</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {motabaaFanyaFields.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={6}
                className="text-center text-muted-foreground"
              >
                لاتوجد بيانات متابعة فنية.{" "}
              </TableCell>
            </TableRow>
          ) : (
            motabaaFanyaFields.map((field, index) => (
              <TableRow className="text-center" key={field.id}>
                <TableCell>{index + 1}</TableCell>

                <TableCell className="">
                  <Controller
                    control={control}
                    name={`motabaa_fanya.${index}.mokef`}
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
                    name={`motabaa_fanya.${index}.bookNumber`}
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
                    name={`motabaa_fanya.${index}.bookDate`}
                    render={({ field: controllerField, fieldState }) => (
                      <input type="date"
                        className="text-center"
                        readOnly
                        {...controllerField}
                        value={controllerField.value ?? ""}
                        aria-invalid={fieldState.invalid}
                      />
                    )}
                  />
                </TableCell>

                <TableCell className="text-center">
                  <Controller
                    control={control}
                    name={`motabaa_fanya.${index}.engazFany`}
                    render={({ field: controllerField, fieldState }) => (
                      <input
                        className="text-center"
                        readOnly
                        {...controllerField}
                        value={controllerField.value ?? ""}
                        aria-invalid={fieldState.invalid}
                      />
                    )}
                  />
                </TableCell>

                 <TableCell className="text-center">
                  <Controller
                    control={control}
                    name={`motabaa_fanya.${index}.nesbatEnheraf`}
                    render={({ field: controllerField, fieldState }) => (
                      <input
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
                        onClick={() => handleEditClick(index)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="destructive"
                    onClick={() => removeMotabaaFanya(index)}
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
            onClick={() => setOpenMutabaFnyaDialog(true)}
          >
            <PlusCircleIcon />
          </Button>

      
     <AddMutabaFanyaDialog
            open={openMutabaFnyaDialog}
            onOpenChange={setOpenMutabaFnyaDialog}
            onAdd={(data) =>
              appendMotabaaFanya(data)              
            }
          />

           <EditMutabaFanyaDialog
                  open={openEdit}
                  onOpenChange={setOpenEdit}
                  data={editingData}
                  onSave={handleEditSave}
                />
    </div>
  );
};

export default MutabaFanyaTable;
