import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {  MakawenatType } from '@/lib/validation/zod-schema';
import { Control, useFieldArray } from 'react-hook-form';
import MutabaFanyaTable from './mutabafanya/MutabaFanyaTable';
import { AddMutabaFanyaDialog } from './mutabafanya/AddMutabaFanyaDialog';


type Props = {
  control: Control<MakawenatType>;
};
const AccordionCard = ({ control }: Props) => {

 
    
      const {
        fields: motabaaMalyFields,
        append: appendMotabaaMaly,
        update: updateMotabaaMaly,
        remove: removeMotabaaMaly,
      } = useFieldArray({
        control,
        name: "motabaa_Maly",
      });
    
      const {
        fields: motabaaQanwnFields,
        append: appendMotabaaQanwn,
        update: updateMotabaaQanwn,
        remove: removeMotabaaQanwn,
      } = useFieldArray({
        control,
        name: "motabaa_Qanwn",
      });
  return (
    <div>

   
    <Card className="w-full p-4 my-4 ">
  <CardHeader>
        <CardTitle className="text-lg font-semibold">متابعة المشروع:</CardTitle>
        <CardDescription>
          متابعة المشروع من حيث المتابعة الفنية والمالية والقانونية
        </CardDescription>
      </CardHeader>
<Accordion defaultValue={["shipping"]} className="w-full ">
      <AccordionItem value="shipping">
        <AccordionTrigger className="text-md font-semibold">
          المتابعة الفنية
        </AccordionTrigger>
        <AccordionContent>
         <MutabaFanyaTable control={control} />
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="returns">
        <AccordionTrigger className="text-md font-semibold">
          المتابعة القانونية
        </AccordionTrigger>
        <AccordionContent>
          Returns accepted within 30 days. Items must be unused and in original
          packaging. Refunds processed within 5-7 business days.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="support">
        <AccordionTrigger className="text-md font-semibold">
          المتابعة المالية
        </AccordionTrigger>
        <AccordionContent>
          Reach us via email, live chat, or phone. We respond within 24 hours
          during business days.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
    </Card>

           </div>
  )
}

export default AccordionCard