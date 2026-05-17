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
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  location: z.string().min(2, "Location is required"),
  tradition: z.string().min(1, "Please select a tradition"),
  topicsString: z.string().min(2, "Please specify topics of interest"),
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
      topicsString: "",
      availability: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    const topics = values.topicsString.split(",").map(t => t.trim()).filter(Boolean);
    
    createChavrusa.mutate({
      data: {
        name: values.name,
        email: values.email,
        location: values.location,
        tradition: values.tradition,
        topics,
        availability: values.availability,
        message: values.message,
      }
    }, {
      onSuccess: () => {
        setIsSuccess(true);
      },
      onError: (error) => {
        toast({
          title: "Submission failed",
          description: error.error || "An error occurred. Please try again.",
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
    <div className="min-h-[calc(100vh-4rem)] py-12 px-4 flex justify-center bg-background">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl w-full"
      >
        <div className="text-center mb-10">
          <Book className="w-12 h-12 mx-auto text-primary mb-4 opacity-80" />
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">Find a Chavrusa</h1>
          <p className="text-lg text-muted-foreground">
            Connect with a study partner to learn together. Whether you are looking to study Parsha, Gemara, or Halacha, we will find a match that fits your background and schedule.
          </p>
        </div>

        <Card className="bg-card border-border shadow-sm">
          <CardHeader>
            <CardTitle>Your Details</CardTitle>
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
                          <Input placeholder="Avraham ben Sarah" {...field} />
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
                          <Input type="email" placeholder="you@example.com" {...field} />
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
                          <Input placeholder="City, Country" {...field} />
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
                            <SelectTrigger>
                              <SelectValue placeholder="Select tradition" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="ashkenazi">Ashkenazi</SelectItem>
                            <SelectItem value="sephardi">Sephardi</SelectItem>
                            <SelectItem value="chassidic">Chassidic</SelectItem>
                            <SelectItem value="dati-leumi">Dati Leumi</SelectItem>
                            <SelectItem value="chareidi">Chareidi</SelectItem>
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
                  name="topicsString"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Topics of Interest</FormLabel>
                      <FormControl>
                        <Input placeholder="Gemara, Halacha, Parsha, Mussar (comma separated)" {...field} />
                      </FormControl>
                      <FormDescription>
                        List the areas of Torah you are most interested in studying.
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
                        <Input placeholder="e.g. Sunday evenings, Weekday mornings (EST)" {...field} />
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
                          placeholder="Any specific requests, language preferences, or goals?" 
                          className="resize-none min-h-[100px]"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" className="w-full h-12 text-base font-medium" disabled={createChavrusa.isPending}>
                  {createChavrusa.isPending ? "Submitting..." : "Request Chavrusa"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
