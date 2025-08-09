
import DiscoverSearchBar from '@/components/discover/discover-search-bar';
import TrendingPractitioners from '@/components/discover/trending-practitioners';
import PopularGroups from '@/components/discover/popular-groups';
import FeaturedTopics from '@/components/discover/featured-topics';
import UpcomingEvents from '@/components/discover/upcoming-events';
import { Separator } from '@/components/ui/separator';
import TrendingPosts from '@/components/discover/trending-posts';

export default function DiscoverPage() {
  return (
    <div className="container mx-auto p-5 md:p-8 lg:p-10">
      <div className="space-y-8 md:space-y-12">
        <DiscoverSearchBar />
        <TrendingPosts />
        <Separator />
        <TrendingPractitioners />
        <Separator />
        <PopularGroups />
        <Separator />
        <FeaturedTopics />
        <Separator />
        <UpcomingEvents />
      </div>
    </div>
  );
}
