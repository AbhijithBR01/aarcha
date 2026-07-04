import Reveal from './Reveal'

/**
 * Consistent eyebrow + title + subtitle heading block for every section.
 */
export default function SectionHeading({ eyebrow, title, subtitle, center = true }) {
  return (
    <div className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {eyebrow && (
        <Reveal variant="fade">
          <span className="eyebrow">{eyebrow}</span>
        </Reveal>
      )}
      <Reveal variant="blur" delay={0.05}>
        <h2 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">
          <span className="text-gradient">{title}</span>
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal variant="fade" delay={0.15}>
          <p className="mt-4 text-base leading-relaxed text-silver/80">{subtitle}</p>
        </Reveal>
      )}
    </div>
  )
}
