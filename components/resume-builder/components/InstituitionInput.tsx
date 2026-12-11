import { useState, useEffect } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Command, CommandInput, CommandEmpty, CommandGroup, CommandItem } from "@/components/ui/command";
import { ChevronsUpDown } from "lucide-react";
import { Label } from "@/components/ui/label";
import { useDebounce } from "@/hooks/useDebounce";
import { Control, FieldErrors, UseFormSetValue } from "react-hook-form";
import { FormValues } from "../types";
import { RichTextFormField } from "./RichTextFormField";

interface InstitutionInputProps {
    control: Control<FormValues>
    setValue: UseFormSetValue<FormValues>
    errors: FieldErrors<FormValues>
    index: number
}

interface Institution {
    name: string;
    country: string;
}

export const InstituitionInputComponent = ({ control, setValue, errors, index }: InstitutionInputProps) => {
    const [open, setOpen] = useState(false);
    const [results, setResults] = useState<Institution[]>([]);
    const [query, setQuery] = useState("");
    const [loading, setLoading] = useState(false);
    const debouncedQuery = useDebounce(query, 300);

    useEffect(() => {
        const fetchUniversities = async () => {
            setLoading(true);
            try {
                const response = await fetch(`/api/universities?q=${debouncedQuery}`);
                if (response.ok) {
                    const data = await response.json();
                    setResults(data || []);
                } else {
                    setResults([]);
                }
            } catch (error) {
                console.error('Error fetching universities:', error);
                setResults([]);
            } finally {
                setLoading(false);
            }
        };

        fetchUniversities();
    }, [debouncedQuery]);

    return (
        <div className="space-y-2">
            <Label>Institution</Label>
            <div className="flex items-start gap-2">
                <div className="min-w-0 flex-1">
                    <RichTextFormField
                        control={control}
                        name={`education.${index}.institution`}
                        placeholder="Institution name"
                    />
                </div>
                <Popover open={open} onOpenChange={setOpen}>
                    <PopoverTrigger asChild>
                        <Button variant="outline" type="button" className="shrink-0">
                            Find
                            <ChevronsUpDown className="ml-2 h-4 w-4 opacity-50" />
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-80 p-0 max-h-64 overflow-y-auto">
                        <Command>
                            <CommandInput
                                placeholder="Search institution..."
                                value={query}
                                onValueChange={setQuery}
                            />
                            <CommandEmpty>
                                {loading ? "Loading..." : "No results found"}
                            </CommandEmpty>
                            {!loading && results.length > 0 && (
                                <CommandGroup>
                                    {results.map((u) => (
                                        <CommandItem
                                            key={`${u.name}-${u.country}`}
                                            value={u.name}
                                            onSelect={() => {
                                                setOpen(false);
                                                setValue(`education.${index}.institution`, u.name, { shouldValidate: true });
                                                setValue(`education.${index}.location`, u.country, { shouldValidate: true });
                                            }}
                                        >
                                            {u.name} ({u.country})
                                        </CommandItem>
                                    ))}
                                </CommandGroup>
                            )}
                        </Command>
                    </PopoverContent>
                </Popover>
            </div>
            {errors.education?.[index]?.institution && (
                <p className="text-destructive text-sm">
                    {errors.education[index]?.institution?.message}
                </p>
            )}
        </div>
    );
};
