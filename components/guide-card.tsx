import Link from "next/link";
import { Icon, type IconName } from "@/lib/icons";
import { LIB_BASE, topic, fmtDate } from "@/lib/library-shared";
import type { Guide } from "@/lib/health-library";
import { TMHImage } from "@/components/tmh-image";
import type { ImageName } from "@/lib/images";

/* Photo from a plain public path (e.g. /patient-guides/images/x.webp)
   rather than a processed TMHImage name. Same picture > img markup. */
export function PublicPhoto({
  src,
  alt,
  priority,
}: {
  src: string;
  alt: string;
  priority?: boolean;
}) {
  return (
    <picture>
      <img
        src={src}
        alt={alt}
        width={1280}
        height={720}
        style={{ objectPosition: "50% 50%" }}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding={priority ? "sync" : "async"}
      />
    </picture>
  );
}

/* Guide card: designed cover (topic tone + tree + icon) or photo cover. */
export function GuideCard({
  guide,
  base = LIB_BASE,
}: {
  guide: Guide;
  base?: string;
}) {
  const t = topic(guide.topic);
  return (
    <Link className="gc" href={`${base}${guide.slug}/`} data-c={guide.topic}>
      {guide.cover.kind === "photo" ? (
        <span
          className="cov ph"
          style={
            guide.cover.src.startsWith("/")
              ? { aspectRatio: "16 / 9" }
              : undefined
          }
        >
          {guide.cover.src.startsWith("/") ? (
            <PublicPhoto src={guide.cover.src} alt={guide.cover.alt} />
          ) : (
            <TMHImage
              name={guide.cover.src as ImageName}
              alt={guide.cover.alt}
              sizes="(min-width: 1000px) 380px, (min-width: 641px) 46vw, 92vw"
            />
          )}
          <span className="lb">{t.label}</span>
          <span className="rt">
            <Icon name="CLOCK" />
            {guide.readingTime} min
          </span>
        </span>
      ) : (
        <span className={`cov ${guide.cover.tone ?? t.tone}`}>
          <i className="tree" aria-hidden="true" />
          <span className="lb">{t.label}</span>
          <span className="rt">
            <Icon name="CLOCK" />
            {guide.readingTime} min
          </span>
          <span className="ci">
            <Icon name={(guide.cover.icon ?? t.icon) as IconName} />
          </span>
        </span>
      )}
      <span className="bd">
        <span className="gc-t">{guide.title}</span>
        <span className="gc-x">{guide.inBrief.summary}</span>
        <span className="ft">
          <TMHImage
            name="dr-mithila-desai/portrait"
            alt=""
            sizes="30px"
            objectPosition="50% 22%"
          />
          <span>
            <b>Dr. Mithila Desai</b>
            <br />
            {fmtDate(guide.datePublished)}
          </span>
          <span className="rv2">
            <Icon name="SHIELD" />
            Reviewed
          </span>
        </span>
      </span>
    </Link>
  );
}
