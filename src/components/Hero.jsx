import { settings, hero } from "../content.js";
import { Tag } from "./ui.jsx";

export default function Hero() {
  return (
    <section id="top" className="bg-cream py-12 lg:py-24">
      <div className="mx-auto grid max-w-[1120px] items-center gap-12 px-6 lg:grid-cols-2">
        {/* Portrait first on mobile */}
        <div className="relative order-first mx-auto w-full max-w-sm lg:order-last lg:max-w-md">
          <div aria-hidden="true" className="absolute -right-4 -top-4 h-40 w-40 rounded-full bg-marigold" />
          {hero.profileImage && (
            <img
              src={hero.profileImage}
              alt={`${settings.name}, profile portrait`}
              fetchPriority="high"
              className="relative aspect-[4/5] w-full rounded-[24px] border-[1.5px] border-ink bg-peach object-cover object-top shadow-hard"
            />
          )}
          <span className="sticker absolute -bottom-4 -left-2 sm:-left-6">{hero.sticker}</span>
        </div>

        <div>
          <Tag marigold>{settings.roleLine}</Tag>
          <h1 className="mt-6">
            {hero.headlinePre} <span className="highlight">{hero.headlineHighlight}</span> {hero.headlinePost}
          </h1>
          <p className="mt-6 max-w-xl text-muted">
            <span className="font-bold text-ink">{settings.name}.</span> {hero.subtext}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#work" className="btn btn-primary">See the work</a>
            <a href={settings.cvUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">Get my CV</a>
          </div>
          <p className="mt-6 inline-flex min-h-[32px] items-center gap-2 rounded-full border-[1.5px] border-ink bg-cream px-4 py-1 text-sm font-medium">
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-marigold ring-1 ring-ink" />
            {settings.availabilityLine}
          </p>
          {settings.showLocationLine && <p className="mt-3 text-sm font-medium text-muted">{settings.locationLine}</p>}
        </div>
      </div>
    </section>
  );
}
