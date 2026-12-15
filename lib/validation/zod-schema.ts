import { z } from "zod";

// Makwenat schema
export const EditMakwenatSchema = z.object({
  // mukwenID: z.number(),
  // projectID: z.number(),

  mukwenName: z.string().min(1, { message: "*" }),
  KulfaTotal: z.string().min(1, { message: "*" }),
  txtehala: z.string().min(1, { message: "*" }),
  txtcompany: z.string().nullish().optional(),
  txtakedNumber: z.string().nullish().optional(),
  dtakedDate: z.string().nullish().optional(),
  txtContractName: z.string().nullish().optional(),
  txtMobashraDate: z.string().nullish().optional(),
  txtnotes: z.string().optional(),

  // Replace these placeholders with the actual nested schemas
  // motabaa_fanya: z.array(z.any()),
  // motabaa_Maly: z.array(z.any()),
  // motabaa_Qanwn: z.array(z.any()),
});

// Project schema
export const EditProjectSchema = z.object({
  proID: z.number().min(1, { message: "*" }),
  Estethmar: z.string().min(1, { message: "*" }),
  Bab: z.string().min(1, { message: "*" }),
  Keshem: z.string().min(1, { message: "*" }),
  Qataa: z.string().min(1, { message: "*" }),
  Mada: z.string().min(1, { message: "*" }),
  Nawaa: z.string().min(1, { message: "*" }),
  Tasalsl: z.string().min(1, { message: "*" }),

  proname: z.string().min(1, { message: "حقل مطلوب" }),
  KalfaEdrag: z.string().min(1, { message: "*" }),
  Jehamostafed: z.string().min(1, { message: "*" }),
  EdragYear: z.string().min(1, { message: "*" }),

  notes: z.string().optional(),
  currentKulfa: z.string().min(1, { message: "*" }),

  makwenat: z.array(EditMakwenatSchema).optional(),
});

// schemas for add

//Add Makwenat schema
export const AddMakwenatSchema = z.object({
  mukwenName: z.string().min(1, { message: "*" }),
  KulfaTotal: z.string().min(1, { message: "*" }),
  txtehala: z.string().min(1, { message: "*" }),
  txtcompany: z.string().nullish().optional(),
  txtakedNumber: z.string().nullish().optional(),
  dtakedDate: z.string().nullish().optional(),
  txtContractName: z.string().nullish().optional(),
  txtMobashraDate: z.string().nullish().optional(),
  txtnotes: z.string().optional(),

  // Replace these placeholders with the actual nested schemas
  // motabaa_fanya: z.array(z.any()),
  // motabaa_Maly: z.array(z.any()),
  // motabaa_Qanwn: z.array(z.any()),
});

// add Project schema
export const AddProjectSchema = z.object({
  Estethmar: z.string().min(1, { message: "*" }),
  Bab: z.string().min(1, { message: "*" }),
  Keshem: z.string().min(1, { message: "*" }),
  Qataa: z.string().min(1, { message: "*" }),
  Mada: z.string().min(1, { message: "*" }),
  Nawaa: z.string().min(1, { message: "*" }),
  Tasalsl: z.string().min(1, { message: "*" }),

  proname: z.string().min(1, { message: "حقل مطلوب" }),
  KalfaEdrag: z.string().min(1, { message: "*" }),
  Jehamostafed: z.string().min(1, { message: "*" }),
  EdragYear: z.string().min(1, { message: "*" }),

  notes: z.string().optional(),
  currentKulfa: z.string().min(1, { message: "*" }),

  makwenat: z.array(AddMakwenatSchema).optional(),
});

// Add schema
// export const addProjectSchema = projectSchema.omit({
//   proID: true,

// });

// // Edit schema
// export const editProjectSchema = projectSchema.extend({
//   proID: z.number(),
// });

// Types
// export type ProjectFormData = z.infer<typeof projectSchema>;
// export type AddProjectData = z.infer<typeof addProjectSchema>;
export type EditProjectData = z.infer<typeof EditProjectSchema>;
export type EditMakwenatData = z.infer<typeof EditMakwenatSchema>;

export type AddProjectData = z.infer<typeof AddProjectSchema>;
export type AddMakawenatData = z.infer<typeof AddMakwenatSchema>;

// ============ makawenat =====================
export const MotabaaFanyaSchema = z.object({
  // motabaaMalyID:z.number(),
  //   mokawenID: z.number(),
  bookNumber: z.string().nullish().optional(),
  bookDate: z.string().nullish().optional(),
  engazFany: z.string().min(1, { message: "*" }),
  engazMokhatat: z.string().min(1, { message: "*" }),
  mokef: z.string().min(1, { message: "*" }),
  notes: z.string().nullish().optional(),
  nesbatEnheraf: z.string().nullish().optional(),
  txtEstelamDate: z.string().nullish().optional(),
});

export const projectStatus = [
  "متوقف",
  "متوقف جزئي",
  "متوقف كلي",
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

export const AddMotabaaFanyaSchema = z.object({
  bookNumber: z.string().min(1, { message: "*" }),
  bookDate: z.string().min(1, { message: "*" }),
  engazFany: z.string().min(1, { message: "*" }),
  engazMokhatat: z.string().min(1, { message: "*" }),
  mokef: z.enum(projectStatus, { error: "يرجى اختيار الموقف" }),
  notes: z.string().nullish().optional(),
  nesbatEnheraf: z.string().nullish().optional(),
  txtEstelamDate: z.string().nullish().optional(),
});

export const sanadTypes = ["سند قيد", "سند صرف"] as const;

export const MotabaaMalySchema = z.object({
  // motabaaMalyID:z.number() ,
  // mokawenID: z.number(),
  SanadNumber: z.string(),
  SanadDate: z.string().nullish().optional(),
  SanadType: z.enum(sanadTypes, { error: "يرجى اختيار سند " }),
  MablagMasrof: z.string().optional(),
  notes: z.string().nullish().optional(),
});

export const AddMotabaaMalySchema = z.object({
  SanadNumber: z.string().min(1, { message: "*" }),
  SanadDate: z.string().min(1, { message: "*" }),
  SanadType: z.enum(sanadTypes, { error: "يرجى اختيار سند " }),
  MablagMasrof: z.string().min(1, { message: "*" }),
  notes: z.string().nullish().optional(),
});

export const molhekTypes = ["سلفة"
  , "امر غيار او كشف اضافي",
"امر غيار رقم 1",
"امر غيار رقم 2",
"امر غيار رقم 3",
"امر غيار رقم 4",
"امر غيار رقم 5",
"امر غيار رقم 6",
"امر غيار رقم 7",
"امر غيار رقم 8",
"امر غيار رقم 9",
"امر غيار رقم 10",
] as const;

export const MotabaaQanwnySchema = z.object({
  // motabaaQanwneyaID: z.number(),
  // mokawenID: z.number(),
  txtMulhekName: z.enum(molhekTypes, {
    error: "يرجى اختيار اسم ملحق عقد صحيح",
  }),
  dtBookDate: z.string(),
  txtBookNumber: z.string(),
  txtMablag: z.string(),
  txtModa: z.string(),
  txtnotes: z.string().nullish().optional(),
  txtMablagEstehdath: z.string(),
});

export const AddMotabaaQanwnySchema = z.object({
  // txtMulhekName: z.string().min(1, { message: "*" }),
  txtMulhekName: z.enum(molhekTypes, {
    error: "يرجى اختيار اسم ملحق عقد صحيح",
  }),
  dtBookDate: z.string().min(1, { message: "*" }),
  txtBookNumber: z.string().min(1, { message: "*" }),
  txtMablag: z.string().nullish().optional(),
  txtMablagEstehdath: z.string().nullish().optional(),
  txtModa: z.string().nullish().optional(),
  txtnotes: z.string().nullish().optional(),
});

export const MakawenatSchema = z.object({
  mukwenID: z.number().min(1, { message: "*" }),
  projectID: z.number().min(1, { message: "*" }),

  mukwenName: z.string().min(1, { message: "*" }),
  KulfaTotal: z.string().min(1, { message: "*" }),
  txtehala: z.string().min(1, { message: "*" }),
  txtcompany: z.string().nullish().optional(),
  txtakedNumber: z.string().nullish().optional(),
  dtakedDate: z.string().nullish().optional(),
  txtContractName: z.string().nullish().optional(),
  txtMobashraDate: z.string().nullish().optional(),
  txtnotes: z.string().optional(),

  motabaa_fanya: z.array(MotabaaFanyaSchema).optional(),
  motabaa_Maly: z.array(MotabaaMalySchema).optional(),
  motabaa_Qanwn: z.array(MotabaaQanwnySchema).optional(),
  projects: EditProjectSchema,
});

export const EditMakawenatSchema = z.object({
  mukwenName: z.string().min(1, { message: "*" }),
  KulfaTotal: z.string().min(1, { message: "*" }),
  txtehala: z.string().min(1, { message: "*" }),
  txtcompany: z.string().nullish().optional(),
  txtakedNumber: z.string().nullish().optional(),
  dtakedDate: z.string().nullish().optional(),
  txtContractName: z.string().nullish().optional(),
  txtMobashraDate: z.string().nullish().optional(),
  txtnotes: z.string().optional(),

  motabaa_fanya: z.array(MotabaaFanyaSchema).optional(),
  motabaa_Maly: z.array(MotabaaMalySchema).optional(),
  motabaa_Qanwn: z.array(MotabaaQanwnySchema).optional(),
});

export type MakawenatType = z.infer<typeof MakawenatSchema>;
export type MotabaaFanyaType = z.infer<typeof MotabaaFanyaSchema>;
export type MotabaaMalyType = z.infer<typeof MotabaaMalySchema>;
export type MotabaaQanwnyType = z.infer<typeof MotabaaQanwnySchema>;

export type AddMotabaaFanyaType = z.infer<typeof AddMotabaaFanyaSchema>;
export type AddMotabaaQanwnyType = z.infer<typeof AddMotabaaQanwnySchema>;
export type AddMotabaaMalyaType = z.infer<typeof AddMotabaaMalySchema>;
export type EditMakawenatType = z.infer<typeof EditMakawenatSchema>;
