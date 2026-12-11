import { Label } from "@radix-ui/react-dropdown-menu";
import { Control, FieldErrors } from "react-hook-form";
import { FormValues } from "../types";
import { RichTextFormField } from "../components/RichTextFormField";

interface JobTitleStepProps {
    control: Control<FormValues>;
    errors: FieldErrors<FormValues>;
}

export const JobTitleStep: React.FC<JobTitleStepProps> = ({ control, errors }) => {
    return(
        <div className="space-y-4">
            <div className="space-y-2">
                <Label>Job Title</Label>
                <RichTextFormField
                    control={control}
                    name="jobTitle"
                    placeholder="Enter your desired job title (e.g.,Undergrad student, UI Developer, Business Analyst)"
                />
                {errors.jobTitle && 
                    <p className="text-destructive text-sm">{errors.jobTitle.message}</p>}
            </div>
        </div>
    )
}