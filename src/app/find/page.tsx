
'use client';

import { redirect } from 'next/navigation';

// This page just redirects to the default country (US) find page.
export default function FindRedirectPage() {
  redirect('/us/find');
}
