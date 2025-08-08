import ModerationForm from '@/components/moderation-form';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

export default function ModerationPage() {
  return (
    <div className="container mx-auto py-8 max-w-2xl">
      <h1 className="text-3xl font-bold mb-6 font-headline">AI Moderation Assistant</h1>
      <Card>
        <CardHeader>
          <CardTitle>Content Review</CardTitle>
          <CardDescription>
            This page is a direct interface to our AI moderation tool. Enter any text below to check if it violates Mevity's community guidelines. This same model is used to automatically review new posts before they are published.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ModerationForm />
        </CardContent>
      </Card>
    </div>
  );
}
