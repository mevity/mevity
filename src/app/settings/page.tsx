
import { UserProfileForm } from '@/components/settings/user-profile-form';
import { Separator } from '@/components/ui/separator';

export default function SettingsProfilePage() {
  return (
    <div className="space-y-6 container mx-auto p-5 md:p-8 lg:p-10 max-w-2xl">
      <div className="h-16" />
      <div>
        <h3 className="text-lg font-medium">Profile</h3>
        <p className="text-sm text-muted-foreground">
          This is how others will see you on the site.
        </p>
      </div>
      <Separator />
      <UserProfileForm />
    </div>
  );
}
