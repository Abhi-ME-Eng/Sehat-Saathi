"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Bot, Loader2, Sparkles } from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { getSymptomAnalysis } from "@/app/actions";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  symptoms: z.string().min(10, { message: "Please provide a more detailed description of your symptoms." }).max(500, { message: "Please limit your description to 500 characters." }),
});

type SymptomCheckerCardProps = {
  className?: string;
};

export function SymptomCheckerCard({ className }: SymptomCheckerCardProps) {
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      symptoms: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setAnalysis(null);

    const result = await getSymptomAnalysis(values.symptoms);

    if (result.success && result.analysis) {
      setAnalysis(result.analysis);
    } else {
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: result.error || "An unknown error occurred.",
      });
    }
    setIsLoading(false);
  }

  return (
    <Card className={cn("transition-all duration-300 hover:shadow-lg flex flex-col md:flex-row", className)}>
      <CardHeader className="flex-shrink-0 md:w-1/3 md:border-r">
        <div className="flex flex-col items-center text-center">
            <div className="p-4 bg-primary/20 rounded-full">
                <Bot className="w-12 h-12 text-primary" />
            </div>
            <CardTitle className="text-2xl mt-4">AI Symptom Checker</CardTitle>
            <CardDescription>Enter symptoms to get initial guidance.</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col gap-4 p-6 w-full">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="symptoms"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Describe your symptoms</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., I have a persistent cough, a slight fever, and a headache..."
                      className="resize-none"
                      rows={4}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                "Analyze Symptoms"
              )}
            </Button>
          </form>
        </Form>
        {(isLoading || analysis) && (
          <div className="mt-4 border-t pt-4 flex-grow flex flex-col">
            <h3 className="font-semibold flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5 text-primary" />
              Preliminary Analysis
            </h3>
            {isLoading && (
              <div className="space-y-2 pt-2">
                <div className="animate-pulse bg-muted h-4 w-3/4 rounded-md"></div>
                <div className="animate-pulse bg-muted h-4 w-full rounded-md"></div>
                <div className="animate-pulse bg-muted h-4 w-5/6 rounded-md"></div>
              </div>
            )}
            {analysis && (
              <ScrollArea className="h-48 pr-4">
                <p className="text-sm whitespace-pre-wrap">{analysis}</p>
              </ScrollArea>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
