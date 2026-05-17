import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { Book, CheckCircle2 } from "lucide-react";
import { useCreateChavrusa } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { TopicsMultiSelect } from "@/components/ui/topics-multi-select";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  location: z.string().min(2, "Location is required"),
  tradition: z.string().min(1, "Please select a tradition"),
  topics: z.array(z.string()).min(1, "Please select at least one topic"),
  availability: z.string().min(2, "Please specify your availability"),
  message: z.string().optional(),
});

export default function Chavrusa() {
  const [isSuccess, setIsSuccess] = useState(false);
  const createChavrusa = useCreateChavrusa();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      location: "",
      tradition: "",
      topics: [],
      availability: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    createChavrusa.mutate({
      data: {
        name: values.name,
        email: values.email,
        location: values.location,
        tradition: values.tradition,
        topics: values.topics,
        availability: values.availability,
        message: values.message,
      }
    }, {
      onSuccess: () => {
        setIsSuccess(true);
      },
      onError: () => {
        toast({
          title: "Submission failed",
          description: "An error occurred. Please try again.",
          variant: "destructive",
        });
      }
    });
  }

  if (isSuccess) {
    return (
      <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full text-center space-y-6 bg-card p-8 rounded-xl border border-border shadow-sm"
        >
          <div className="mx-auto w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-serif font-bold text-foreground">Request Received</h2>
          <p className="text-muted-foreground text-lg">
            Thank you for registering. We are looking for the right study partner for you and will be in touch via email soon.
          </p>
          <Button onClick={() => setIsSuccess(false)} variant="outline" className="mt-8">
            Submit another request
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <div className="bg-[#1a4731] text-white">
        <div className="max-w-2xl mx-auto px-6 py-12 text-center">
          <p className="text-[#c9a84c] text-xs font-semibold tracking-[0.2em] uppercase mb-3">
            For Everyone
          </p>
          <h1 className="font-serif text-4xl font-semibold mb-3">Find a Chavrusa</h1>
          <p className="text-[#a8c5a0] text-base leading-relaxed">
            Whether you're in New York, London, Melbourne, or anywhere in between — register here and we'll match you with a Torah study partner. No prior experience needed.
          </p>
        </div>
      </div>

      <div className="py-12 px-4 flex justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl w-full"
        >
          <Card className="bg-card border-border shadow-sm">
            <CardHeader>
              <div className="flex items-center gap-3 mb-1">
                <Book className="w-5 h-5 text-primary" />
                <CardTitle>Register as a Chavrusa Partner</CardTitle>
              </div>
              <CardDescription>Tell us a bit about yourself so we can make a great match.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input data-testid="input-name" placeholder="Avraham ben Sarah" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input data-testid="input-email" type="email" placeholder="you@example.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="location"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Location</FormLabel>
                          <FormControl>
                            <Input data-testid="input-location" placeholder="City, Country" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="tradition"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Tradition / Background</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-tradition">
                                <SelectValue placeholder="Select tradition" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="ashkenazi">Ashkenazi</SelectItem>
                              <SelectItem value="sephardi">Sephardi</SelectItem>
                              <SelectItem value="chassidic">Chassidic</SelectItem>
                              <SelectItem value="dati-leumi">Dati Leumi</SelectItem>
                              <SelectItem value="chareidi">Chareidi</SelectItem>
                              <SelectItem value="modern-orthodox">Modern Orthodox</SelectItem>
                              <SelectItem value="traditional">Traditional</SelectItem>
                              <SelectItem value="other">Other / Mixed</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="topics"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Topics of Interest</FormLabel>
                        <FormControl>
                          <TopicsMultiSelect
                            value={field.value}
                            onChange={field.onChange}
                            placeholder="Select topics you'd like to study..."
                          />
                        </FormControl>
                        <FormDescription>
                          Select all topics you're interested in — we'll use this to find the best match.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="availability"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Availability</FormLabel>
                        <FormControl>
                          <Input data-testid="input-availability" placeholder="e.g. Sunday evenings, Weekday mornings (EST)" {...field} />
                        </FormControl>
                        <FormDescription>
                          Please include your timezone.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Additional Comments (Optional)</FormLabel>
                        <FormControl>
                          <Textarea
                            data-testid="textarea-message"
                            placeholder="Any specific requests, language preferences, or goals?"
                            className="resize-none min-h-[100px]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button data-testid="button-submit" type="submit" className="w-full h-12 text-base font-medium" disabled={createChavrusa.isPending}>
                    {createChavrusa.isPending ? "Submitting..." : "Register for Chavrusa"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
