import { SiteHeader } from '@/components/layout/site-header'
import { Skeleton } from '@/components/ui/skeleton'

export default function Loading() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="bg-cream-100">
        <section className="px-6 pt-24 pb-20 sm:pt-32">
          <div className="mx-auto max-w-5xl space-y-6">
            <Skeleton className="h-3 w-40" />
            <Skeleton className="h-14 w-[min(48rem,100%)]" />
            <Skeleton className="h-14 w-[min(40rem,100%)]" />
            <div className="mt-8 space-y-3">
              <Skeleton className="h-5 w-[min(36rem,100%)]" />
              <Skeleton className="h-5 w-[min(32rem,100%)]" />
              <Skeleton className="h-5 w-[min(28rem,100%)]" />
            </div>
            <div className="mt-10 flex gap-3">
              <Skeleton className="h-11 w-40" />
              <Skeleton className="h-11 w-44" />
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
