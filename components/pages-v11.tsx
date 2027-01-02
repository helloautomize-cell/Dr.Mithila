import Link from "next/link";
import { BookButton } from "@/components/book-button";
import { InlineCta } from "@/components/inline-cta";
import { Confirm } from "@/components/confirm";
import { Reveal } from "@/components/reveal";
import { TMHImage } from "@/components/tmh-image";
import { TeamSection } from "@/components/team-section";
import { Icon, IconTile } from "@/lib/icons";
import { site } from "@/lib/site-config";
import {
  AreasOfCareBento,
  AwardList,
  CareFlow4,
  ConcernGrid,
  EndBand,
  FaqSplit,
  InnerHero,
  PrivacyBand,
  PhotoDuo,
  SectionHead,
  ServiceWayCard,
  TeamMosaic,
  TriCards,
  RoleCards,
} from "@/components/v11";
import { PathPhoto, TherapyPath } from "@/components/v11-live";

/* ============ /dr-mithila-desai/ ============ */
const FACTS: [string, React.ReactNode][] = [
  [
    "Qualification",
    <>
      PhD <Confirm>subject, university, year</Confirm>
    </>,
  ],
  [
    "Registration",
    <>
      Registered with the Rehabilitation Council of India (RCI)
    </>,
  ],
  ["In practice", "35 years"],
  [
    "Languages",
    <>
      English, Hindi <Confirm>others</Confirm>
    </>,
  ],
  ["Sessions", "Borivali West, Andheri West and online"],
  ["Recognition", "ELLE India Mental Health Expert of the Year, 2026"],
];

const HOW = [
  {
    icon: "EAR" as const,
    t: "Listening Comes First",
    p: "The early sessions are about understanding what is happening and what matters to you.",
  },
  {
    icon: "TOOL" as const,
    t: "Skills You Can Use",
    p: "Practical ways to handle worry, low mood or conflict between sessions.",
  },
  {
    icon: "LEAF" as const,
    t: "The Present Moment",
    p: "Mindfulness, noticing what is happening now without judging it, is at the heart of how I work.",
  },
  {
    icon: "STAR" as const,
    t: "Your Strengths",
    p: "I look at what already helps you, and build on it.",
  },
  {
    icon: "CHAT" as const,
    t: "Plain Words",
    p: "I explain what I notice and why I suggest something, so therapy never feels like a mystery.",
  },
  {
    icon: "LINK" as const,
    t: "Working with Others",
    p: "With your consent, I can speak with your psychiatrist, doctor or your child's school.",
  },
];

export function DoctorPage() {
  return (
    <main>
      <section className="phero g">
        <div className="wrap">
          <div className="xph" style={{ justifySelf: "start" }}>
            <div className="fr">
              <TMHImage
                name="dr-mithila-desai/dr-armchair"
                alt="Dr. Mithila Desai seated in a calm therapy room, listening"
                sizes="(min-width: 900px) 500px, 100vw"
                objectPosition="50% 20%"
              />
            </div>
            <div className="xfl b" suppressHydrationWarning>
              <span className="xi">
                <Icon name="AWARD" />
              </span>
              <div>
                <b>ELLE India 2026</b>
                <small>Mental Health Expert of the Year</small>
              </div>
            </div>
          </div>
          <div>
            <span className="xtag">
              <span>
                <Icon name="USER" />
              </span>
              Clinical Psychologist · Borivali West
            </span>
            <h1>
              Dr. Mithila Desai, Clinical <em>Psychologist</em>
            </h1>
            <div className="facts">
              {FACTS.map(([k, v]) => (
                <div key={k}>
                  <small>{k}</small>
                  <b>{v}</b>
                </div>
              ))}
            </div>
            <div className="cta">
              <BookButton href="/contact/#pay" label="Book with Dr. Desai" />
              <a className="ghost" href={`tel:${site.phoneTel}`}>
                <Icon name="TEL" /> {site.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        className="sec g"
        style={{ background: "#fff", borderTop: "1px solid var(--line)" }}
      >
        <div className="wrap xab">
          <Reveal className="col">
            <div className="a">
              <TMHImage
                name="dr-mithila-desai/dr-desk"
                alt="Dr. Mithila Desai at her desk"
                sizes="(min-width: 900px) 460px, 100vw"
              />
            </div>
            <div className="q">
              <p>
                &quot;Healing begins the moment you feel truly heard.&quot;
              </p>
              <small>
                Dr. Desai&apos;s guiding principle{" "}
                <Confirm>as my words</Confirm>
              </small>
            </div>
          </Reveal>
          <div className="tx">
            <span className="eyebrow">01 · About</span>
            <h2 className="h2" style={{ margin: "8px 0 6px" }}>
              Thirty five years of <em>listening</em>.
            </h2>
            <p className="lead" style={{ maxWidth: "none" }}>
              I am a clinical psychologist in Borivali West, Mumbai, and
              also see patients in Andheri West. I hold a PhD and have worked in psychology for 35 years.
              I see adults, teenagers, children, couples and families for
              talking therapy and psychological assessment, in person and
              online.
            </p>
            <p className="muted">
              Alongside my clinical work, I have worked with schools for many
              years, supporting students, parents and teachers, and has
              counselled employees through workplace programmes. I began my
              career as a psychology lecturer in 1989, and writes for
              newspapers and magazines.
            </p>
            <div className="xpsy">
              <span className="xi">
                <Icon name="PILL" />
              </span>
              <div>
                <b>Therapy first, with care joined up</b>
                <p>
                  As a clinical psychologist, I help through talking
                  therapy and assessment. When medicine may also help, she
                  suggests a psychiatrist and, with your consent, works
                  alongside them.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec g">
        <div className="wrap">
          <TherapyPath
            sticky={
              <>
                <span className="eyebrow">02 · My story</span>
                <h2 className="h2" style={{ margin: "22px 0 20px" }}>
                  A life spent helping people <em>be heard</em>.
                </h2>
                <PathPhoto
                  img="dr-mithila-desai/dr-portrait"
                  alt="Portrait of Dr. Mithila Desai"
                  icon="SPROUT"
                  caption="From a family that talked about everything, to a practice built on listening."
                />
              </>
            }
            steps={[
              {
                icon: "FAMILY",
                n: "Growing up",
                title: "A home where feelings were spoken about",
                text: "I grew up as the middle child in a Maharashtrian business family, with parents who were progressive for their time. Feelings, needs and opinions were discussed openly at home, and no topic was off limits. My family often helped people in need, and that care for others shaped my early on.",
              },
              {
                icon: "COMPASS",
                n: "School years",
                title: "A mentor who saw my strengths",
                text: (
                  <>
                    My mother chose a retired scientist to tutor me, and he encouraged
                    me to make social and behavioural science my main focus.
                    At school I was head girl, captain of my RSP team and was
                    selected for an interstate cultural event.
                  </>
                ),
              },
              {
                icon: "BOOK",
                n: "1986",
                title: "Choosing psychology",
                text: "There were only about 30 psychology seats across the University of Mumbai, and books were found mainly at the American library in town. I chose the subject anyway, and still counts those years of effort among my most valuable.",
              },
              {
                icon: "CAP",
                n: "1989",
                title: "Teaching, then the therapy room",
                text: "My psychology professor invited me to lecture at a reputed college. After two years of teaching I turned to what drew me most: helping people with complex emotional and relationship difficulties.",
              },
              {
                icon: "SCHOOL",
                n: "1990s",
                title: "Taking psychology to schools",
                text: (
                  <>
                    When few people knew what a psychologist did, I went to
                    schools myself, running seminars for parents at D.A.V.
                    schools. I then founded my own career guidance
                    programme, starting at IES schools, my own school. With a
                    team of trusted counsellors it reached more than 12,000
                    students a year, with workshops for parents and teachers,
                    and published career guidance magazines to support students
                    who couldn&apos;t afford counselling.{" "}
                    <Confirm>name the company?</Confirm>
                  </>
                ),
              },
              {
                icon: "BRIEF",
                n: "Alongside",
                title: "Workplaces and the written word",
                text: "As an employee assistance (EAP) consultant to leading companies, I have supported employees through clinical and personal concerns. I have written as a guest columnist for Femina, Mid-day and Psycho Logs, and answers readers' questions in The Times of India.",
              },
              {
                icon: "SPROUT",
                n: "Today",
                title: "The Mental Health, Borivali West",
                text: "I continue to see adults, children, couples and families, in person and online, with the same belief I started with: people grow when they feel truly heard.",
              },
            ]}
          />
          <div className="xlife">
            <Reveal className="k">
              <span className="xi">
                <Icon name="LEAF" />
              </span>
              <h3>What life taught her</h3>
              <p>
                Life brought its share of hard days: losing loved ones,
                recovering from serious injuries after accidents, moving
                between cities, and balancing work with raising two daughters,
                both now entrepreneurs. What carried me through was staying
                in the present moment. It came to me naturally long before
                I knew the word mindfulness, and today it is at the heart of
                how I help others.
              </p>
            </Reveal>
            <Reveal className="q" delay={0.08}>
              <small>In my words</small>
              <blockquote>
                &quot;Hard times often teach us what our spirit needs most.
                Hold your head up, keep going, and let life strengthen you.
                Your past was never a mistake if you learned from it.&quot;
              </blockquote>
              <small
                style={{
                  color: "var(--on-dark-2)",
                  letterSpacing: 0,
                  textTransform: "none",
                  fontWeight: 400,
                }}
              >
                Dr. Mithila Desai <Confirm>wording</Confirm>
              </small>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="g">
        <div className="wrap">
          <InlineCta
            title="Does this feel like the right fit?"
            text="Most people know within the first session whether they can talk to someone. Book one with Dr. Desai, in Borivali West, Andheri West or online."
            bookLabel="Book with Dr. Desai"
            waTopic="a session with Dr. Desai"
          />
        </div>
      </section>
      <section className="sec g">
        <div className="wrap">
          <SectionHead
            eyebrow="03 · How I work"
            title={
              <>
                Listening comes <em>first</em>.
              </>
            }
            lead="Six things clients can expect from the first session onwards."
          />
          <div className="why" style={{ marginTop: 0 }}>
            {HOW.map((c, i) => (
              <Reveal key={c.t} delay={i * 0.08}>
                <span className="wi">
                  <Icon name={c.icon} />
                </span>
                <h3>{c.t}</h3>
                <p>{c.p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec g" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <SectionHead
            eyebrow="04 · Beyond the therapy room"
            title={
              <>
                Schools, workplaces and <em>stages</em>.
              </>
            }
            lead="Much of my work happens where people learn, work and gather."
          />
          <div className="xbey">
            <Reveal className="ph">
              <TMHImage
                name="dr-mithila-desai/dr-talk-2026"
                alt="Dr. Mithila Desai receiving a plaque at the Resilient Living Conference"
                sizes="(min-width: 900px) 480px, 100vw"
              />
              <div>
                <small>Resilient Living Conference · 2026</small>
                <h3>
                  Speaking on relationships and the role they play in resilient
                  living
                </h3>
              </div>
            </Reveal>
            <div className="ls">
              <Reveal as="article">
                <IconTile name="SCHOOL" />
                <div>
                  <h3>Schools</h3>
                  <p>
                    Career guidance, workshops and training for students,
                    parents and teachers, reaching more than 12,000 students a
                    year.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={0.08} as="article">
                <IconTile name="BRIEF" />
                <div>
                  <h3>Workplaces</h3>
                  <p>
                    Employee assistance (EAP) consultant to leading companies,
                    supporting employees through clinical and personal
                    concerns.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={0.16} as="article">
                <IconTile name="PEN" />
                <div>
                  <h3>Teaching and writing</h3>
                  <p>
                    A psychology lecturer from 1989, and a guest columnist for
                    Femina, Mid-day and Psycho Logs.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section
        className="sec g"
        style={{ background: "#fff", borderTop: "1px solid var(--line)" }}
      >
        <div className="wrap">
          <TherapyPath
            sticky={
              <>
                <span className="eyebrow">05 · Training and roles</span>
                <h2 className="h2" style={{ margin: "22px 0 20px" }}>
                  Education, roles and <em>awards</em>.
                </h2>
              </>
            }
            steps={[
              {
                icon: "CAP",
                n: "PhD",
                title: "Clinical psychology",
                text: (
                  <>
                    University and year <Confirm />
                  </>
                ),
              },
              {
                icon: "CAP",
                n: "Master's",
                title: "Clinical psychology",
                text: (
                  <>
                    University of Mumbai <Confirm />
                  </>
                ),
              },
              {
                icon: "TOOL",
                n: "Training",
                title: "CBT and REBT practitioner",
                text: <Confirm />,
              },
              {
                icon: "SHIELD",
                n: "Registration",
                title: "Rehabilitation Council of India",
                text: (
                  <>
                    CRR number <Confirm />
                  </>
                ),
              },
              {
                icon: "PEN",
                n: "1989",
                title: "Psychology lecturer",
                text: (
                  <>
                    A reputed college in Mumbai, for two years{" "}
                    <Confirm>college</Confirm>
                  </>
                ),
              },
              {
                icon: "SCHOOL",
                n: "Founder",
                title: "Career guidance programme for schools",
                text: "Programmes for more than 12,000 students a year, starting at IES schools",
              },
              {
                icon: "BRIEF",
                n: "Consultant",
                title: "Employee assistance programmes",
                text: "Counselling for employees of leading companies",
              },
              {
                icon: "AWARD",
                n: "2006",
                title: "NASP Award for Excellence in School Psychological Services",
                text: <Confirm>awarding body: Indian Education Society</Confirm>,
              },
              {
                icon: "AWARD",
                n: "2012",
                title: "Excellence in Clinical Psychology Award",
                text: "For relationship counselling",
              },
              {
                icon: "AWARD",
                n: "2018",
                title: "Global Women Achievers Award",
                text: "Psychological Transformer",
              },
              {
                icon: "AWARD",
                n: "2023",
                title: "Dr. APJ Abdul Kalam Health Award",
                text: "Service excellence in mental health",
              },
              {
                icon: "SPROUT",
                n: "Founder",
                title: "The Mental Health, Borivali West",
                text: "Earlier known as Power of Mind",
              },
              {
                icon: "AWARD",
                n: "2023",
                title: "Excellence in Mental Health and Wellness",
                text: "Women Entrepreneur Awards",
              },
              {
                icon: "AWARD",
                n: "2026",
                title: "Mental Health Expert of the Year",
                text: "ELLE India Beauty and Wellness Awards",
              },
            ]}
          />
        </div>
      </section>

      <section className="sec g">
        <div className="wrap">
          <SectionHead
            eyebrow="06 · Recognition"
            title={
              <>
                Recognised for her <em>work</em>.
              </>
            }
          />
          <div className="xaw">
            <Reveal className="awc">
              <TMHImage
                name="dr-mithila-desai/elle-2026"
                alt="Dr. Desai receiving the ELLE India award"
                sizes="(min-width: 900px) 500px, 100vw"
              />
              <div>
                <small>ELLE India · 2026</small>
                <h3>Mental Health Expert of the Year</h3>
                <p>ELLE India Beauty and Wellness Awards</p>
              </div>
            </Reveal>
            <Reveal className="awc" delay={0.08}>
              <TMHImage
                name="dr-mithila-desai/award-2023"
                alt="Dr. Desai with the Women Entrepreneur Award"
                objectPosition="30% 20%"
                sizes="(min-width: 900px) 500px, 100vw"
              />
              <div>
                <small>Women Entrepreneur Awards · 2023</small>
                <h3>Excellence in Mental Health and Wellness</h3>
                <p>Women Entrepreneur Awards</p>
              </div>
            </Reveal>
          </div>
          <AwardList />
        </div>
      </section>

      <section
        className="sec g"
        style={{ background: "#fff", borderTop: "1px solid var(--line)" }}
      >
        <div className="wrap">
          <SectionHead
            eyebrow="07 · In the media"
            title={
              <>
                Sharing what she <em>knows</em>.
              </>
            }
            lead="I write and speak so that more people can understand mental health, in plain words."
          />
          <div className="xpr">
            <div className="top">
              <Reveal className="ft">
                <small>
                  The Times of India · Talk It Out{" "}
                  <Confirm>date and link</Confirm>
                </small>
                <h3>
                  When pushing kids to excel in studies, how much is too much?
                </h3>
                <p>
                  In The Times of India&apos;s Talk It Out series, expert
                  counsellors answer readers&apos; mental health questions. Dr.
                  Desai, as clinical psychologist and couples therapist,
                  answered three of them:
                </p>
                <ul>
                  <li>
                    A parent worried that pressure at home was making two hard
                    working children stressed before exams.
                  </li>
                  <li>
                    A young man unsure whether to tell a close friend how he
                    feels.
                  </li>
                  <li>
                    A young woman feeling low while preparing for exams, under
                    family pressure to marry.
                  </li>
                </ul>
                <p>
                  My advice: turn pressure into a shared conversation,
                  separate one worry from another, and reach out for support
                  early, because asking for help is a sign of strength.
                </p>
              </Reveal>
              <Reveal className="clip" as="figure" delay={0.08}>
                <a
                  href="/images/dr-mithila-desai/toi-talk-it-out-2026.jpg"
                  target="_blank"
                  rel="noopener"
                >
                  <TMHImage
                    name="dr-mithila-desai/toi-talk-it-out-2026"
                    sizes="(min-width: 900px) 360px, 86vw"
                  />
                </a>
                <figcaption>
                  The Times of India, City page · Talk It Out. Tap to read the
                  full page.
                </figcaption>
              </Reveal>
            </div>
            <div className="ls">
              <Reveal as="article">
                <IconTile name="PEN" />
                <div>
                  <h3>Femina</h3>
                  <p>Guest columnist</p>
                </div>
              </Reveal>
              <Reveal delay={0.06} as="article">
                <IconTile name="PEN" />
                <div>
                  <h3>Mid-day</h3>
                  <p>Guest columnist</p>
                </div>
              </Reveal>
              <Reveal delay={0.12} as="article">
                <IconTile name="BOOK" />
                <div>
                  <h3>Psycho Logs</h3>
                  <p>
                    Guest columnist, and a contributing writer to many other
                    publications
                  </p>
                </div>
              </Reveal>
              <Reveal delay={0.18} as="article">
                <IconTile name="AWARD" />
                <div>
                  <h3>ELLE India</h3>
                  <p>
                    Mental Health Expert of the Year, Beauty and Wellness
                    Awards 2026
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section
        className="sec g"
        style={{ background: "#fff", borderTop: "1px solid var(--line)" }}
      >
        <div className="wrap">
          <span className="eyebrow">08 · What I help with</span>
          <div className="xh">
            <h2 className="h2" style={{ marginTop: 22 }}>
              Areas of <em>care</em>.
            </h2>
            <p className="lead">Tap a topic to read more about it.</p>
          </div>
          <AreasOfCareBento />
        </div>
      </section>

      <section className="sec g">
        <div className="wrap">
          <FaqSplit
            eyebrow="09 · Questions"
            title={
              <>
                About Dr. <em>Desai</em>.
              </>
            }
            card={{
              img: "dr-mithila-desai/dr-door",
              alt: "Dr. Desai at the door of her consultation room",
              pos: "50% 15%",
              title: "Your First Session",
              text: "A conversation, not a test. See what happens and what to bring.",
              cta: (
                <Link className="link" href="/plan-your-visit/">
                  Plan your first session <Icon name="ARR" />
                </Link>
              ),
            }}
            reviewer={false}
            faqs={[
              {
                q: 'Why is a psychologist called "Dr."?',
                a: 'I hold a PhD, the highest university degree, which is why I use the title "Dr.". My training is in understanding thoughts, feelings and behaviour, and helping people through talking therapy and assessment. When medicine is part of the plan, I work alongside a psychiatrist.',
              },
              {
                q: "Does Dr. Desai see children?",
                a: (
                  <>
                    Yes, usually with a parent involved in some sessions. For
                    younger children, play and drawing are often part of the
                    session, because children may find it easier to show than to
                    tell. <Confirm>youngest age</Confirm>
                  </>
                ),
              },
              {
                q: "Which languages can I speak in my session?",
                a: (
                  <>
                    English or Hindi <Confirm>Marathi, Gujarati</Confirm>. Many
                    people mix languages, and that is fine. Use whatever words
                    feel natural to you.
                  </>
                ),
              },
              {
                q: "Can you give me a certificate or a letter?",
                a: "After an assessment I write a report. I can also write letters for schools, colleges or employers when appropriate and you agree. Official disability certificates are issued by government medical boards.",
              },
            ]}
          />
          <EndBand
            eyebrow="Book with Dr. Desai"
            title={
              <>
                Start with one <em>conversation</em>.
              </>
            }
            text="In person on Gulmohar Road, Borivali West, or online for Indians living abroad."
            img="clinic/clinic-room"
            imgAlt="Dr. Desai's consultation room"
            primary={{ href: "/contact/#pay", label: "Book a Session" }}
            ghost={{
              href: `tel:${site.phoneTel}`,
              label: (
                <>
                  <Icon name="TEL" /> {site.phoneDisplay}
                </>
              ),
            }}
          />
        </div>
      </section>
    </main>
  );
}

/* ============ /services/ ============ */
const WAYS = [
  {
    n: 1,
    icon: "PERSON" as const,
    title: "Individual Therapy",
    text: "One-to-one sessions for adults, for worry, low mood, stress or a hard season.",
    href: "/individual-therapy/",
    img: {
      img: "dr-mithila-desai/dr-armchair" as const,
      alt: "Dr. Desai listening in a calm therapy room",
      pos: "50% 25%",
    },
  },
  {
    n: 2,
    icon: "CHILD" as const,
    title: "Child and Teen Therapy",
    text: "Support for young people, with parents involved at the right moments.",
    href: "/child-and-teen-therapy/",
    img: {
      img: "scenes/svc-child-teen" as const,
      alt: "A child drawing at a low wooden table with a parent beside them",
    },
  },
  {
    n: 3,
    icon: "RINGS" as const,
    title: "Couples Counselling",
    text: "For couples who feel stuck, before or after marriage.",
    href: "/couples-counselling/",
    img: {
      img: "scenes/svc-couples" as const,
      alt: "A couple seen from behind on a sofa in a warm therapy room",
      pos: "50% 40%",
    },
  },
  {
    n: 4,
    icon: "FAMILY" as const,
    title: "Family Counselling",
    text: "Working through change and conflict together.",
    href: "/family-counselling/",
    img: {
      img: "scenes/svc-family" as const,
      alt: "A warm family therapy room with armchairs and a sofa",
    },
  },
];

const CONCERNS = [
  {
    icon: "MIND" as const,
    title: "Anxiety and Panic",
    text: "Worry that won't switch off, and panic attacks.",
    href: "/anxiety/",
  },
  {
    icon: "CLOUD" as const,
    title: "Depression and Low Mood",
    text: "When everything feels heavy or flat.",
    href: "/depression/",
  },
  {
    icon: "LOOP" as const,
    title: "OCD",
    text: "Unwanted thoughts and repeated checking or cleaning.",
    href: "/ocd/",
  },
  {
    icon: "FLAME" as const,
    title: "Stress, Anger and Burnout",
    text: "When pressure spills into sleep, temper and health.",
    href: "/stress-and-burnout/",
  },
  {
    icon: "SHIELD" as const,
    title: "Trauma",
    text: "After frightening, painful or overwhelming experiences.",
    href: "/trauma/",
  },
  {
    icon: "MIRROR" as const,
    title: "Self-Esteem and Body Image",
    text: "How you see and speak to yourself.",
    href: "/self-esteem-and-body-image/",
  },
  {
    icon: "LEAF" as const,
    title: "Grief and Loss",
    text: "Living with a death or another big loss.",
    href: "/grief-and-loss/",
  },
  {
    icon: "MOON" as const,
    title: "Sleep Problems",
    text: "Trouble falling or staying asleep.",
    href: "/sleep-problems/",
  },
];

export function ServicesPageV11() {
  return (
    <main>
      <InnerHero
        tag={{ icon: "COMPASS", label: "Therapy, Assessment and Programmes" }}
        title={
          <>
            How we can <em>help</em>.
          </>
        }
        lead="Talking therapy and psychological assessment with Dr. Mithila Desai in Borivali West, Andheri West and online. Start with the way of working that fits your situation, or with the concern you'd like help with."
        bookLabel="Book a session"
        link={{ href: "#x-con", label: "Find Your Concern" }}
        trust={[
          { icon: "PERSON", label: "Individuals" },
          { icon: "RINGS", label: "Couples" },
          { icon: "FAMILY", label: "Families" },
          { icon: "SCHOOL", label: "Schools and Workplaces" },
        ]}
        photo={{
          img: "clinic/clinic-room",
          alt: "The consultation room with a wooden desk and window light",
        }}
        floats={[
          {
            pos: "a",
            icon: "GLOBE",
            title: "In Person or Online",
            sub: "Borivali, Andheri and abroad",
          },
        ]}
      />

      <section className="sec g" style={{ paddingTop: "clamp(20px,3vw,40px)" }}>
        <div className="wrap">
          <SectionHead
            eyebrow="01 · Ways we work"
            title={
              <>
                For one person, two, or a whole <em>family</em>.
              </>
            }
            lead="Pick who the sessions are for. I adapt how I work to each."
          />
          <div className="xways">
            {WAYS.map((w) => (
              <ServiceWayCard key={w.title} w={w} />
            ))}
          </div>
        </div>
      </section>

      <section
        className="sec g"
        id="x-con"
        style={{
          background: "#fff",
          borderTop: "1px solid var(--line)",
          scrollMarginTop: 90,
        }}
      >
        <div className="wrap">
          <SectionHead
            eyebrow="02 · Concerns"
            title={
              <>
                What would you like help <em>with</em>?
              </>
            }
            lead="Each page explains the signs, how therapy helps and what you can try today."
          />
          <ConcernGrid
            items={CONCERNS}
            feature={{
              icon: "GLOBE",
              title: "Online Therapy for Indians Abroad",
              text: "Sessions planned around your time zone. Video sessions with Dr. Desai for Indians living abroad, at a booked time.",
              href: "/online-therapy/",
              cta: "Book an online session",
              img: "dr-mithila-desai/dr-online",
              imgAlt: "Dr. Desai in an online video session",
            }}
          />
        </div>
      </section>

      <section className="sec g">
        <div className="wrap">
          <SectionHead
            eyebrow="03 · Assessments and programmes"
            title={
              <>
                Clear answers, and support beyond the <em>room</em>.
              </>
            }
          />
          <TriCards
            cards={[
              {
                small: "Assessments",
                title: "Clear Answers, in Plain Words",
                img: {
                  img: "scenes/svc-assessment",
                  alt: "A desk with a questionnaire, a pencil, a timer and a cup of tea",
                },
                items: [
                  "Psychological assessment",
                  "ADHD, learning and neurodiversity",
                  "Career guidance and aptitude testing",
                ],
              },
              {
                small: "For organisations",
                title: "Schools and Workplaces",
                img: {
                  img: "dr-mithila-desai/dr-talk-2026",
                  alt: "Dr. Desai at the Resilient Living Conference",
                  pos: "30% 30%",
                },
                items: [
                  "Workplace wellbeing and EAP counselling",
                  "Workshops for students, parents and teachers",
                ],
              },
              {
                small: "Care that fits your life",
                title: "Here, Online, and Joined Up",
                img: {
                  img: "dr-mithila-desai/dr-online",
                  alt: "Dr. Desai in an online session",
                  pos: "50% 30%",
                },
                items: [
                  "In person in Borivali West or Andheri West, or online by video",
                  "For Indians living abroad, online",
                  "Works alongside your psychiatrist when medicine may help",
                ],
              },
            ]}
          />
          <EndBand
            eyebrow="Not sure where to start?"
            title={
              <>
                Tell us who it&apos;s for. We&apos;ll <em>guide</em> you.
              </>
            }
            text="Your first session is a conversation, not a test. Together you decide on next steps."
            img="dr-mithila-desai/dr-door"
            imgAlt="Dr. Desai at the door of her consultation room"
            imgPos="50% 20%"
            primary={{ href: "/contact/#pay", label: "Book a Session" }}
            ghost={{ href: "/plan-your-visit/", label: "Plan Your First Session" }}
          />
        </div>
      </section>
    </main>
  );
}

/* ============ /our-team/ ============ */
export function TeamPage() {
  return (
    <main>
      <InnerHero
        tag={{ icon: "FAMILY", label: "A Multidisciplinary Team" }}
        title={
          <>
            The people behind The Mental <em>Health</em>.
          </>
        }
        lead={
          <>
            I am Dr. Mithila Desai, a clinical psychologist, and I
            see clients myself. I lead a multidisciplinary team, so you are
            supported by the right person, and medicine can be considered by a
            psychiatrist when it may help. <Confirm>team list</Confirm>
          </>
        }
        bookLabel="Book with Dr. Desai"
        link={{ href: "#x-roles", label: "Who Does What" }}
        media={
          <TeamMosaic
            photos={[
              { img: "dr-mithila-desai/dr-desk", alt: "Dr. Mithila Desai" },
              { img: "team/team-sujay-prabhugaonkar", alt: "Dr. Sujay Prabhugaonkar" },
              { img: "team/team-neha-pansare", alt: "Dr. Neha Pansare" },
              { img: "team/team-ashmi-shah", alt: "Ms. Ashmi R. Shah" },
              { img: "team/team-ashika-shah", alt: "Ms. Ashika Shah" },
              { img: "team/team-vishwa-shah", alt: "Ms. Vishwa Shah" },
            ]}
          />
        }
      />

      <section
        className="sec g"
        style={{ paddingTop: "clamp(40px,5vw,70px)" }}
      >
        <div className="wrap">
          <span className="eyebrow">01 · Meet the team</span>
          <h2 className="h2" style={{ marginTop: 22 }}>
            A dedicated team, one shared <em>approach</em>.
          </h2>
          <TeamSection moreHref="" />
        </div>
      </section>

      <section
        className="sec g"
        id="x-roles"
        style={{
          background: "#fff",
          borderTop: "1px solid var(--line)",
          scrollMarginTop: 90,
        }}
      >
        <div className="wrap">
          <SectionHead
            eyebrow="02 · Who does what"
            title={
              <>
                The right person for each part of your <em>care</em>.
              </>
            }
            lead="Psychologists and psychiatrists train differently and help in different ways. Here is what each person on the team does."
          />
          <RoleCards
            roles={[
              {
                icon: "CHAT",
                title: "Psychologists",
                avatars: [
                  "dr-mithila-desai/dr-desk",
                  "team/team-ashmi-shah",
                  "team/team-ashika-shah",
                ],
                names: "Dr. Desai, Ms. Ashmi Shah, Ms. Ashika Shah",
                dl: [
                  [
                    "What they do",
                    "Talking therapy and psychological assessment, working alongside psychiatrists when medicine is needed.",
                  ],
                  [
                    "When you'd see them",
                    "From your first session. Unless you ask for someone else, your sessions are with Dr. Desai.",
                  ],
                ],
              },
              {
                icon: "PILL",
                title: "Consultant Psychiatrist",
                avatars: ["team/team-sujay-prabhugaonkar"],
                names: (
                  <>
                    Dr. Sujay Prabhugaonkar <Confirm />
                  </>
                ),
                dl: [
                  [
                    "What they do",
                    "A medical doctor who can assess whether medicine may help, and prescribe it.",
                  ],
                  [
                    "When you'd see them",
                    "Only if medicine may help, and only with your consent. You can also keep your own psychiatrist.",
                  ],
                ],
              },
              {
                icon: "TEL",
                title: "Care Coordinator",
                avatars: ["team/team-vishwa-shah"],
                names: "Ms. Vishwa Shah",
                dl: [
                  ["What they do", "Appointments and client queries."],
                  [
                    "When you'd speak to them",
                    "Usually the first voice you hear, when you call or message to book.",
                  ],
                ],
              },
            ]}
          />
        </div>
      </section>

      <section className="sec g">
        <div className="wrap">
          <SectionHead
            eyebrow="03 · How care is shared"
            title={
              <>
                One plan, decided <em>with</em> you.
              </>
            }
            lead="You are never passed around. I stay with you and bring others in only when it helps."
          />
          <CareFlow4
            steps={[
              {
                icon: "TEL",
                title: "You Get in Touch",
                text: "The care coordinator helps you book a time, in person or online.",
              },
              {
                icon: "USER",
                title: "You Meet Dr. Desai",
                text: "Your first session is with me. You talk, and agree on a plan.",
              },
              {
                icon: "LINK",
                title: "A Colleague Joins, if Needed",
                text: "For example, a psychiatrist to talk about medicine. I explain why and ask first.",
              },
              {
                icon: "COMPASS",
                title: "One Shared Plan",
                text: "Everyone works from the same plan, and you review it together.",
              },
            ]}
          />
        </div>
      </section>

      <section className="g">
        <div className="wrap">
          <InlineCta
            title="Not sure who you should see?"
            text="Tell us a little about what's going on and we'll suggest the right person on the team, or book straight in with Dr. Desai."
            waTopic="which therapist to see"
          />
        </div>
      </section>
      <section className="g">
        <div className="wrap">
          <PrivacyBand
            eyebrow="04 · Your privacy"
            statement={
              <>
                The team shares only what is needed for your care, and only when
                you <em style={{ color: "var(--honey)" }}>agree</em>.
              </>
            }
            points={[
              {
                icon: "LOCK",
                title: "Your Consent First",
                text: "No one else joins your care without you saying yes.",
              },
              {
                icon: "SHIELD",
                title: "Only What's Needed",
                text: "Colleagues hear only what helps them help you.",
              },
              {
                icon: "HEART",
                title: "Your Choice of Psychiatrist",
                text: "Keep your own if you have one. I can work alongside them.",
              },
            ]}
          />
        </div>
      </section>

      <section className="sec g">
        <div className="wrap">
          <SectionHead
            eyebrow="05 · Where you'll meet us"
            title={
              <>
                A calm room on Gulmohar <em>Road</em>.
              </>
            }
            lead="Inside Dr. Navalkar's Orthocare & Multi-speciality Clinic building, room C-2, Shimpoli, Borivali West."
          />
          <PhotoDuo
            items={[
              {
                img: "clinic/clinic-room",
                alt: "The consultation room",
                icon: "PERSON",
                caption: "The consultation room",
              },
              {
                img: "clinic/clinic-waiting",
                alt: "The waiting area and reception",
                icon: "CLOCK",
                caption: "The waiting area",
              },
            ]}
          />
        </div>
      </section>

      <section className="sec g" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <FaqSplit
            eyebrow="06 · Questions"
            title={
              <>
                About the <em>team</em>.
              </>
            }
            reviewer={false}
            faqs={[
              {
                q: "Who will I see if I book a session?",
                a: (
                  <>
                    Unless you ask for someone else, your sessions are with Dr.
                    Mithila Desai. If another team member would suit you better,
                    for example a psychiatrist to talk about medicine, I will
                    explain why and ask for your consent first. <Confirm />
                  </>
                ),
              },
              {
                q: "Can I see the psychiatrist directly?",
                a: (
                  <>
                    Please ask when you book. <Confirm>yes or no, and how</Confirm>
                  </>
                ),
              },
              {
                q: "Can I keep my own psychiatrist?",
                a: "Yes. You choose. With your consent, I can work alongside them.",
              },
            ]}
          />
          <EndBand
            eyebrow="Start with Dr. Desai"
            title={
              <>
                One first conversation, then the right <em>support</em>.
              </>
            }
            text="In person on Gulmohar Road, Borivali West, or online."
            img="dr-mithila-desai/dr-door"
            imgAlt="Dr. Desai welcoming you at her door"
            imgPos="50% 20%"
            primary={{ href: "/contact/#pay", label: "Book a Session" }}
            ghost={{ href: "/plan-your-visit/", label: "Plan Your First Session" }}
          />
        </div>
      </section>
    </main>
  );
}
