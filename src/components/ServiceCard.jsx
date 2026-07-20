// Reusable service card matching the Stitch design:
// 16:10 image with top-rounded corners, blush category tag,
// name, description, and a duration/price row.
export default function ServiceCard({ service, actionLabel, onAction, selected }) {
  return (
    <div
      className={`bg-surface-container-lowest rounded-lg overflow-hidden shadow-card
        hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 flex flex-col
        ${selected ? 'ring-2 ring-primary' : ''}`}
    >
      <div className="aspect-[16/10] overflow-hidden">
        <img
          src={service.image}
          alt={service.name}
          loading="lazy"
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-md flex flex-col flex-1">
        <span className="self-start bg-secondary-container text-on-secondary-container text-caption
          px-3 py-1 rounded-full mb-sm capitalize">
          {service.category}
        </span>
        <h3 className="font-display text-headline-sm text-on-surface mb-1">{service.name}</h3>
        <p className="text-body-sm text-on-surface-variant mb-md flex-1">{service.description}</p>
        <div className="flex items-center justify-between mt-auto">
          <span className="flex items-center gap-1 text-body-sm text-on-surface-variant">
            <span className="material-symbols-outlined text-base">schedule</span>
            {service.duration} min
          </span>
          <span className="text-primary font-semibold text-body-lg">${service.price}</span>
        </div>
        {actionLabel && (
          <button
            onClick={onAction}
            className={`mt-md rounded-full h-[44px] font-body text-label-md tracking-[0.3px]
              font-medium transition-all active:scale-95
              ${selected
                ? 'bg-primary text-on-primary'
                : 'bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed'}`}
          >
            {selected ? 'Selected ✓' : actionLabel}
          </button>
        )}
      </div>
    </div>
  )
}
