// Blush header strip used on About / Services / Contact / Booking pages.
export default function PageHeader({ title, subtitle }) {
  return (
    <section className="bg-secondary-container/50 pt-[120px] pb-lg">
      <div className="container-max px-margin-mobile md:px-8 text-center">
        <h1 className="font-display text-headline-lg-mobile md:text-headline-md text-on-surface">
          {title}
        </h1>
        {subtitle && (
          <p className="text-body-md text-on-surface-variant mt-sm max-w-xl mx-auto">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}
