"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onDelete: () => void;
}
export function DeleteProjectDialog({ open, onOpenChange, onDelete }: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <form>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-destructive">حذف المشروع</DialogTitle>
            <DialogDescription>
              حذف المشروع مع مكوناته بشكل نهائي
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="name-1">هل متاكد من حذف المشروع؟</Label>
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose render={<Button variant="outline">الغاء</Button>} />
            <Button type="button" variant={"destructive"} onClick={onDelete}>
              نعم
            </Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
}
