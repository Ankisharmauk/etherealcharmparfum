import Motion from '@/components/Motion'

// A soft fade between the main pages.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <div className="ec-page">
      {children}
      <Motion />
    </div>
  )
}
