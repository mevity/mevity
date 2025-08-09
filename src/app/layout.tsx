
import type { Metadata } from 'next';
import './globals.css';
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import MainNav from '@/components/layout/main-nav';
import { Toaster } from '@/components/ui/toaster';
import { ThemeProvider } from '@/components/theme-provider';
import { FollowProvider } from '@/contexts/FollowContext';
import { GroupProvider } from '@/contexts/GroupContext';
import { AuthProvider } from '@/contexts/AuthContext';
import { FriendProvider } from '@/contexts/FriendContext';
import { BookmarkProvider } from '@/contexts/BookmarkContext';
import { MessageProvider } from '@/contexts/MessageContext';
import { ActivityProvider } from '@/contexts/ActivityContext';
import { ActivityPanelProvider } from '@/contexts/ActivityPanelContext';
import ActivityPanel from '@/components/layout/activity-panel';

export const metadata: Metadata = {
  title: 'Mevity - Global Community for Alternative & Holistic Wellness',
  description: 'Join Mevity’s global community for alternative and holistic wellness. Connect with like-minded people, get personalised advice, join groups and events, and book trusted practitioners online or in person.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap"
          rel="stylesheet"
        ></link>
      </head>
      <body className="font-body antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <AuthProvider>
            <FriendProvider>
              <FollowProvider>
                <GroupProvider>
                  <BookmarkProvider>
                    <MessageProvider>
                      <ActivityProvider>
                        <ActivityPanelProvider>
                          <SidebarProvider>
                            <Toaster />
                            <Sidebar>
                              <MainNav />
                            </Sidebar>
                            <ActivityPanel />
                            <SidebarInset>{children}</SidebarInset>
                          </SidebarProvider>
                        </ActivityPanelProvider>
                      </ActivityProvider>
                    </MessageProvider>
                  </BookmarkProvider>
                </GroupProvider>
              </FollowProvider>
            </FriendProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
