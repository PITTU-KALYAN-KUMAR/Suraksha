
"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Send, Megaphone, Loader2, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useUIText } from "@/lib/language-context";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { generateAlertSuggestion } from "@/ai/flows/generate-alert-suggestion";

const formSchema = z.object({
  title: z.string().min(5, { message: "Title must be at least 5 characters." }),
  severity: z.string().min(1, { message: "Severity is required." }),
  message: z.string().min(20, { message: "Message must be at least 20 characters." }),
});

export function AlertBroadcaster() {
  const { toast } = useToast();
  const uiText = useUIText();
  const [isBroadcasting, setIsBroadcasting] = React.useState(false);
  const [isGenerating, setIsGenerating] = React.useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      severity: "Moderate",
      message: "",
    },
  });

  const handleGenerateSuggestion = async () => {
    setIsGenerating(true);
    const severity = form.getValues("severity");
    // For simplicity, we'll use a disaster type. This could be an input field.
    const disasterType = "Wildfire"; 

    try {
      const suggestion = await generateAlertSuggestion({
        disasterType,
        severity,
      });
      form.setValue("title", suggestion.title, { shouldValidate: true });
      form.setValue("message", suggestion.message, { shouldValidate: true });
      toast({
        title: uiText.aiSuggestionGenerated,
        description: uiText.reviewSuggestionDescription,
      });
    } catch (error) {
      console.error("Error generating alert suggestion:", error);
      toast({
        variant: "destructive",
        title: uiText.aiGenerationFailed,
        description: uiText.couldNotGenerateSuggestion,
      });
    } finally {
      setIsGenerating(false);
    }
  };


  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsBroadcasting(true);
    try {
      await addDoc(collection(db, "alerts"), {
        ...values,
        timestamp: serverTimestamp(),
      });
      toast({
        title: uiText.alertBroadcasted,
        description: `"${values.title}" ${uiText.sentToAllUsers}`,
      });
      form.reset();
    } catch (error) {
      console.error("Error broadcasting alert:", error);
      toast({
        variant: "destructive",
        title: uiText.broadcastFailed,
        description: uiText.couldNotSendAlert,
      });
    } finally {
        setIsBroadcasting(false);
    }
  }

  return (
    <Card className="max-w-2xl mx-auto shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
            <Megaphone className="h-5 w-5" />
            {uiText.broadcastNewAlert}
        </CardTitle>
        <CardDescription>
          {uiText.composeAlertDescription}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
             <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{uiText.alertTitle}</FormLabel>
                  <FormControl>
                    <Input placeholder={uiText.alertTitlePlaceholder} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
              <FormField
                control={form.control}
                name="severity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{uiText.severityLevel}</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger><SelectValue placeholder={uiText.selectSeverity} /></SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Info">{uiText.info}</SelectItem>
                        <SelectItem value="Low">{uiText.low}</SelectItem>
                        <SelectItem value="Moderate">{uiText.moderate}</SelectItem>
                        <SelectItem value="High">{uiText.high}</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <Button type="button" variant="outline" onClick={handleGenerateSuggestion} disabled={isGenerating}>
                  {isGenerating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                  {isGenerating ? uiText.generating : uiText.generateWithAI}
                </Button>
            </div>
             <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{uiText.alertMessage}</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder={uiText.alertMessagePlaceholder}
                      className="min-h-[120px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" size="lg" disabled={isBroadcasting}>
              {isBroadcasting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
              {isBroadcasting ? uiText.broadcasting : uiText.broadcastAlert}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
