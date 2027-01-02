import { BookButton } from "@/components/book-button";
import { Icon } from "@/lib/icons";
import { waHref } from "@/lib/whatsapp";

/* Quiet in-content prompt placed right after the section it answers
   (signs, team, bio), so the next step sits where the reader decides. */
export function InlineCta({
  title,
  text,
  bookLabel = "Book a session",
  waTopic,
}: {
  title: string;
  text: string;
  bookLabel?: string;
  waTopic?: string;
}) {
  return (
    <div className="icta">
      <div className="icta-copy">
        <p className="icta-t">{title}</p>
        <p className="icta-x">{text}</p>
      </div>
      <div className="icta-act">
        <BookButton label={bookLabel} />
        <a className="ghost icta-wa" href={waHref(waTopic)} target="_blank" rel="noopener">
          <Icon name="WA" /> Message on WhatsApp
        </a>
      </div>
    </div>
  );
}
