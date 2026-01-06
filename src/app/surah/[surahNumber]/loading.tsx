import { Skeleton } from "@/components/ui/skeleton";

export function AyahListSkeleton() {
    return (
      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="p-6 border rounded-lg space-y-4 bg-card">
            <div className="flex justify-between items-center">
              <Skeleton className="h-6 w-16" />
              <Skeleton className="h-10 w-10 rounded-full" />
            </div>
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        ))}
      </div>
    );
  }

export default function Loading() {
    return (
        <div className="space-y-8">
            <div className="text-center p-8 bg-card rounded-xl shadow-sm space-y-2">
                <Skeleton className="h-10 w-48 mx-auto" />
                <Skeleton className="h-8 w-32 mx-auto" />
                <Skeleton className="h-6 w-40 mx-auto" />
                <div className="mt-4 flex justify-center items-center gap-4">
                    <Skeleton className="h-6 w-20" />
                    <Skeleton className="h-6 w-20" />
                </div>
            </div>

            <div className="p-6 border rounded-lg space-y-4 bg-card">
                <Skeleton className="h-8 w-32" />
                <div className="flex gap-2">
                    <Skeleton className="h-10 w-24" />
                    <Skeleton className="h-10 w-24" />
                    <Skeleton className="h-10 w-24" />
                </div>
                <Skeleton className="h-5 w-full" />
            </div>

            <div className="space-y-4">
                <AyahListSkeleton />
            </div>
        </div>
    )
}
