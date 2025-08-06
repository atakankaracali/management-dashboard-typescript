// components/SkeletonCard.tsx
export default function SkeletonCard() {
  return (
    <div className="animate-pulse bg-white dark:bg-gray-800 p-6 rounded-md shadow-md max-w-md mx-auto mt-16 space-y-4">
      <div className="h-6 w-1/3 bg-gray-300 dark:bg-gray-600 rounded"></div>
      <div className="h-4 w-2/3 bg-gray-300 dark:bg-gray-600 rounded"></div>
      <div className="h-4 w-1/2 bg-gray-300 dark:bg-gray-600 rounded"></div>
      <div className="h-4 w-1/4 bg-gray-300 dark:bg-gray-600 rounded"></div>
    </div>
  )
}
