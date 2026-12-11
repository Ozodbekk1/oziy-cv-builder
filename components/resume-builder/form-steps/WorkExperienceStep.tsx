import { Card } from "@/components/ui/card";
import { Control, UseFormRegister, FieldErrors, UseFieldArrayReturn } from "react-hook-form";
import DatePickerComponent from "../components/DatePicker";
import { FormValues } from "../types";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RichTextFormField } from "../components/RichTextFormField";

// WorkExperienceStep Component
interface WorkExperienceStepProps {
    register: UseFormRegister<FormValues>;
    control: Control<FormValues>;
    errors: FieldErrors<FormValues>;
    fields: UseFieldArrayReturn<FormValues, "workExperience">["fields"];
    append: UseFieldArrayReturn<FormValues, "workExperience">["append"];
    remove: UseFieldArrayReturn<FormValues, "workExperience">["remove"];
  }
  
  export const WorkExperienceStep: React.FC<WorkExperienceStepProps> = ({
    register,
    control,
    errors,
    fields,
    append,
    remove
  }) => {
    return (
      <div className="space-y-6">
        {fields.map((field, index) => (
          <Card key={field.id} className="p-6 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold">Experience {index + 1}</h3>
              <Button 
                type="button" 
                variant="destructive" 
                size="sm"
                onClick={() => remove(index)}
              >
                Remove
              </Button>
            </div>
  
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Job Title</Label>
                <RichTextFormField control={control} name={`workExperience.${index}.jobTitle`} placeholder="Job title" />
                {errors.workExperience?.[index]?.jobTitle && 
                  <p className="text-destructive text-sm">{errors.workExperience[index]?.jobTitle?.message}</p>}
              </div>
  
              <div className="space-y-2">
                <Label>Company Name</Label>
                <RichTextFormField control={control} name={`workExperience.${index}.companyName`} placeholder="Company name" />
                {errors.workExperience?.[index]?.companyName && 
                  <p className="text-destructive text-sm">{errors.workExperience[index]?.companyName?.message}</p>}
              </div>
  
              <div className="space-y-2">
                <Label>Location</Label>
                <RichTextFormField control={control} name={`workExperience.${index}.location`} placeholder="Location" />
              </div>
  
              <div className="space-y-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <DatePickerComponent
                    label="Start Date"
                    register={register}
                    schema={`workExperience.${index}.startDate`}
                    />
                  <DatePickerComponent
                    label="End Date"
                    register={register}
                    schema={`workExperience.${index}.endDate`}
                    end={true}
                    />
                </div>
                {errors.workExperience?.[index]?.startDate && 
                  <p className="text-destructive text-sm">{errors.workExperience[index]?.startDate?.message}</p>}
              </div>
  
              <div className="space-y-2">
                <Label>Job Description</Label>
                <RichTextFormField
                  control={control}
                  name={`workExperience.${index}.description`}
                  minHeight="min-h-[100px]"
                  multiline
                />
              </div>
            </div>
          </Card>
        ))}
  
        <Button
          type="button"
          variant="outline"
          onClick={() => append({ 
            jobTitle: "", 
            companyName: "", 
            location: "", 
            startDate: "", 
            endDate: "", 
            description: "" 
          })}
        >
          Add Work Experience
        </Button>
      </div>
    );
  };
  