import { Skeleton } from "@/components/ui/skeleton";

const ProductSkeleton = () => {
  return (
    <div className="bg-background rounded-lg overflow-hidden border border-border/50">
      {/* Image Skeleton */}
      <div className="aspect-square overflow-hidden bg-champagne">
        <Skeleton className="w-full h-full" />
      </div>

      {/* Content Skeleton */}
      <div className="p-6 md:p-8">
        <Skeleton className="h-3 w-32 mb-4" />
        <Skeleton className="h-8 w-48 mb-3" />
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-3/4 mb-6" />
        
        {/* Features Skeleton */}
        <div className="flex flex-wrap gap-2 mb-6">
          <Skeleton className="h-6 w-24 rounded-full" />
          <Skeleton className="h-6 w-32 rounded-full" />
          <Skeleton className="h-6 w-28 rounded-full" />
        </div>

        {/* Price Skeleton */}
        <Skeleton className="h-8 w-24 mb-6" />

        {/* Buttons Skeleton */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Skeleton className="h-10 flex-1" />
          <Skeleton className="h-10 flex-1" />
        </div>
      </div>
    </div>
  );
};

export default ProductSkeleton;

