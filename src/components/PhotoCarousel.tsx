export type CarouselPhoto = {
  src: string
  fit?: 'cover' | 'contain'
  ratio?: string
}

type PhotoCarouselProps = {
  photos: CarouselPhoto[]
  label: string
  title?: string
}

const SECONDS_PER_PHOTO = 8

export default function PhotoCarousel({ photos, label, title }: PhotoCarouselProps) {
  const loop = [...photos, ...photos]

  return (
    <div className="carousel-block">
      {title && (
        <div className="carousel-head">
          <h4 className="featured-heading">{title}</h4>
        </div>
      )}

      <div className="carousel" role="region" aria-roledescription="carrossel" aria-label={label}>
        <div className="carousel-track" style={{ animationDuration: `${photos.length * SECONDS_PER_PHOTO}s` }}>
          {loop.map((photo, i) => {
            const isCopy = i >= photos.length

            return (
              <div
                key={`${photo.src}-${i}`}
                className="carousel-slide"
                role={isCopy ? undefined : 'img'}
                aria-label={isCopy ? undefined : `${label}, foto ${i + 1} de ${photos.length}`}
                aria-hidden={isCopy || undefined}
                style={{
                  backgroundImage: `url(${photo.src})`,
                  ...(photo.fit === 'contain' ? { backgroundSize: 'contain', backgroundColor: '#f4f6f7' } : {}),
                  ...(photo.ratio ? { aspectRatio: photo.ratio } : {}),
                }}
              />
            )
          })}
        </div>
      </div>
    </div>
  )
}
