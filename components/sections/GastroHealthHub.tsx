import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollPreview } from "@/components/ui/ScrollPreview";

// Source screenshot is 1688 x 5040 (aspect h/w ≈ 2.99). Frame is rendered at
// aspect-[5/6] (1.2 tall:wide) so the image needs to scroll
//   (2.99 - 1.2) / 2.99 ≈ 59.8% of its own height
// to reveal the rest. The CSS keyframes in globals.css use -59.8% and dwell at
// the bottom (46-54%) and at the top between loops (92-100%) so visitors get a
// moment to register each state. ScrollPreview holds the animation back until
// the frame is on screen, then the CSS adds a 1 s start delay.
export function GastroHealthHub() {
  return (
    <section
      id="vancehealthhub"
      className="section-pad relative overflow-hidden bg-teal-50"
    >
      <div className="container-x grid items-center gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-6">
          <p className="section-pretitle">Community · Free to access</p>
          <h2 className="section-title">
            VanceHealthHub: knowledge for patients and practitioners.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-teal-900/80">
            Vance Medical proudly supports{" "}
            <a
              href="https://www.vancehealthhub.co.uk"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-teal-700 underline decoration-teal-300 underline-offset-4 hover:text-teal-900"
            >
              VanceHealthHub.co.uk
            </a>
            , a free, open knowledge platform for people living with
            gastrointestinal conditions, and for the clinicians who care for
            them.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-teal-900/80">
            The Hub brings together patient-friendly explainers, the latest
            clinical evidence, practical guidance on diet and nutrition, and a
            growing community where lived experience and professional expertise
            meet.
          </p>

          <ul className="mt-8 space-y-3">
            <Item>Plain-language guides to IBD, IBS, SIBO and related conditions</Item>
            <Item>Curated clinical content for healthcare professionals</Item>
            <Item>Evidence-informed nutrition and lifestyle resources</Item>
            <Item>A space to share experience, questions and learning</Item>
          </ul>

          <div className="mt-8">
            <a
              href="https://www.vancehealthhub.co.uk"
              target="_blank"
              rel="noreferrer"
              className="cta-teal"
            >
              Visit VanceHealthHub.co.uk
              <span aria-hidden className="ml-2">
                →
              </span>
            </a>
          </div>
        </Reveal>

        <Reveal delay={150} className="md:col-span-6">
          <div className="relative">
            {/* Browser-chrome frame holding the auto-scrolling site preview */}
            <div className="card-lift relative bg-gradient-to-br from-teal-100 to-teal-300 p-4 shadow-card ring-1 ring-teal-300 sm:p-5">
              <div className="overflow-hidden bg-white ring-1 ring-teal-100">
                {/* Faux browser bar */}
                <div className="flex items-center justify-between border-b border-teal-100 bg-teal-50/60 px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span aria-hidden className="h-2.5 w-2.5 bg-teal-300" />
                    <span aria-hidden className="h-2.5 w-2.5 bg-teal-500" />
                    <span aria-hidden className="h-2.5 w-2.5 bg-teal-700" />
                  </div>
                  <span className="text-xs font-semibold text-teal-700">
                    vancehealthhub.co.uk
                  </span>
                </div>
                {/* Scrollable preview window */}
                {/* Starts scrolling 1 s after the window first appears on screen */}
                <ScrollPreview>
                  <Image
                    src="/vancehealthhub-screenshot.png"
                    alt="Preview of the VanceHealthHub website, scrolling through the community hero, condition guides, recipes and latest articles."
                    width={1688}
                    height={5040}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="block h-auto w-full select-none"
                    priority={false}
                  />
                </ScrollPreview>
              </div>
            </div>
            <div
              aria-hidden
              className="animate-float-slow absolute -right-6 -top-6 h-24 w-24 bg-teal-500/50 blur-2xl"
            />
            <div
              aria-hidden
              className="animate-float-slow absolute -bottom-8 -left-6 h-32 w-32 bg-teal-300 blur-3xl"
              style={{ animationDelay: "1.5s" }}
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Item({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3 text-base text-teal-900/85">
      <span
        aria-hidden
        className="mt-2 inline-block h-1.5 w-1.5 shrink-0 bg-teal-700"
      />
      {children}
    </li>
  );
}
