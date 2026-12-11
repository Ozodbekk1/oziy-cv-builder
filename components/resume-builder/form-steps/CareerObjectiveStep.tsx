import { Label } from "@radix-ui/react-dropdown-menu";
import { Control, FieldErrors } from "react-hook-form";
import { FormValues } from "../types";
import { RichTextFormField } from "../components/RichTextFormField";

interface CareerObjectiveStepProps {
    control: Control<FormValues>;
    errors: FieldErrors<FormValues>;
}
export const CareerObjectiveStep: React.FC<CareerObjectiveStepProps> = ({ control, errors }) => {
    return(
        <div className="space-y-4">
        <div className="space-y-2">
          <Label>Career Objective</Label>
          <RichTextFormField
            control={control}
            name="objective"
            placeholder="Write a brief summary of your career objectives..."
            minHeight="min-h-[200px]"
            multiline
          />
          {errors.objective && 
            <p className="text-destructive text-sm">{errors.objective.message}</p>}
        </div>
      </div>
    )
}