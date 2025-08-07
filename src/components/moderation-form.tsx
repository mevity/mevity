'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { moderateContent, type ModerateContentOutput } from '@/ai/flows/ai-moderation-assistant';
import { useToast } from '@/hooks/use-toast';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CheckCircle, AlertTriangle } from 'lucide-react';

const formSchema = z.object({
  text: z.string().min(10, {
    message: 'Please enter at least 10 characters to analyze.',
  }),
});

export default function ModerationForm() {
  const [result, setResult] = useState<ModerateContentOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      text: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      const moderationResult = await moderateContent(values);
      setResult(moderationResult);
    } catch (error) {
      console.error('Moderation failed:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to moderate content. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="text"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Text to Analyze</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="e.g., A post, a comment, or a user bio..."
                    className="min-h-[150px]"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading}>
            {isLoading ? 'Analyzing...' : 'Analyze Content'}
          </Button>
        </form>
      </Form>

      {result && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Moderation Result</CardTitle>
          </CardHeader>
          <CardContent>
            {result.isFlagged ? (
              <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Content Flagged</AlertTitle>
                <AlertDescription>{result.reason}</AlertDescription>
              </Alert>
            ) : (
              <Alert variant="default" className="border-green-500/50 text-green-700 dark:border-green-500/50 dark:text-green-400 [&>svg]:text-green-700 dark:[&>svg]:text-green-400">
                <CheckCircle className="h-4 w-4" />
                <AlertTitle>Content Clear</AlertTitle>
                <AlertDescription>
                  This content does not appear to violate community guidelines.
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
