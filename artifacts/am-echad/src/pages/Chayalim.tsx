import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { Shield, CheckCircle2 } from "lucide-react";
import { useCreateChayalim } from "@workspace/api-client-react";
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
import { TopicsMultiSelect } from "@/components/ui/topics-multi-select";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  unit: z.string().optional(),
  topics: z.array(z.string()).min(1, "Please select at least one topic"),
  availability: z.string().min(2, "Please specify your availability"),
  message: z.string().optional(),
});

export default function Chayalim() {
  const [isSuccess, setIsSuccess] = useState(false);
  const createChayalim = useCreateChayalim();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      unit: "",
      topics: [],
      availability: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    createChayalim.mutate({
      data: {
        name: values.name,
        email: values.email,
        unit: values.unit,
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
      <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center p-4 bg-primary/5">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full text-center space-y-6 bg-card p-8 rounded-xl border border-primary/20 shadow-lg"
        >
          <div className="mx-auto w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mb-6">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-serif font-bold text-foreground">Request Received, Chayal</h2>
          <p className="text-muted-foreground text-lg">
            It is our honor. We are matching you with a partner who can accommodate your schedule. Stay safe.
          </p>
          <Button onClick={() => setIsSuccess(false)} variant="outline" className="mt-8 border-primary text-primary hover:bg-primary/10">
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
            For Chayalim
          </p>
          <h1 className="font-serif text-4xl font-semibold mb-3">Torah Study for Soldiers</h1>
          <p className="text-[#a8c5a0] text-base leading-relaxed">
            Diaspora Jews are waiting to learn with you. We understand your schedule is unpredictable — we will find someone flexible who honors your service.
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
          <Card className="bg-card border-primary/20 shadow-md">
            <CardHeader className="bg-primary/5 border-b border-primary/10 pb-6">
              <div className="flex items-center gap-3 mb-1">
                <Shield className="w-5 h-5 text-primary" />
                <CardTitle className="text-primary">Soldier Registration</CardTitle>
              </div>
              <CardDescription className="text-foreground/70">
                Secure and confidential. Only your first name and study preferences will be shared with your matched partner.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name or Nickname</FormLabel>
                          <FormControl>
                            <Input data-testid="input-name" placeholder="David" {...field} />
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
                          <FormLabel>Email or WhatsApp Number</FormLabel>
                          <FormControl>
                            <Input data-testid="input-email" placeholder="Contact method" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="unit"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Unit (Optional)</FormLabel>
                        <FormControl>
                          <Input data-testid="input-unit" placeholder="Golani, Nahal, etc." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="topics"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>What would you like to learn?</FormLabel>
                        <FormControl>
                          <TopicsMultiSelect
                            value={field.value}
                            onChange={field.onChange}
                            placeholder="Select topics..."
                          />
                        </FormControl>
                        <FormDescription>
                          Choose one or more — we'll match you with someone who shares your interests.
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
                        <FormLabel>Availability & Format</FormLabel>
                        <FormControl>
                          <Input data-testid="input-availability" placeholder="e.g. Weekends only, WhatsApp voice notes, Video calls" {...field} />
                        </FormControl>
                        <FormDescription>
                          Let us know how and when works best for you, even if it's irregular.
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
                        <FormLabel>Additional Notes (Optional)</FormLabel>
                        <FormControl>
                          <Textarea
                            data-testid="textarea-message"
                            placeholder="Anything else we should know?"
                            className="resize-none min-h-[100px]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button data-testid="button-submit" type="submit" className="w-full h-14 text-lg font-medium shadow-lg" disabled={createChayalim.isPending}>
                    {createChayalim.isPending ? "Submitting..." : "Submit Request"}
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
