
import { UserProfileForm } from '@/components/settings/user-profile-form';
import { Separator } from '@/components/ui/separator';
import PageContainer from '@/components/layout/page-container';

export default function SettingsProfilePage() {
  return (
    <PageContainer className="max-w-2xl">
      <div>
        <h3 className="text-lg font-medium">Profile</h3>
        <p className="text-sm text-muted-foreground">
          This is how others will see you on the site.
        </p>
      </div>
      <Separator />
      <UserProfileForm />
    </PageContainer>
  );
}
