import { Skeleton } from "@/components/ui/skeleton";

const ReviewSkeleton = () => {
  return (
    <div className="flex-shrink-0 w-[380px] md:w-[400px] bg-background rounded-xl p-6 md:p-8 border border-border/50">
      {/* Rating Skeleton */}
      <div className="flex items-center gap-1 mb-4">
        <Skeleton className="h-4 w-4 rounded" />
        <Skeleton className="h-4 w-4 rounded" />
        <Skeleton className="h-4 w-4 rounded" />
        <Skeleton className="h-4 w-4 rounded" />
        <Skeleton className="h-4 w-4 rounded" />
        <Skeleton className="h-4 w-12 ml-2" />
      </div>

      {/* Review Text Skeleton */}
      <div className="mb-6 space-y-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
      </div>

      {/* Product Badge Skeleton */}
      <Skeleton className="h-6 w-32 rounded-full mb-6" />

      {/* Customer Info Skeleton */}
      <div className="flex items-center gap-4">
        <Skeleton className="w-12 h-12 rounded-full" />
        <div className="flex-1">
          <Skeleton className="h-5 w-32 mb-2" />
          <Skeleton className="h-4 w-40" />
        </div>
      </div>
    </div>
  );
};

export default ReviewSkeleton;

