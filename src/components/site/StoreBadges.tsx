import { SITE } from "@/lib/site";
import { withUtm } from "@/lib/utm";

const APP_STORE = "https://apps.apple.com/us/app/peak-life-ai-vedic-astrology/id6770478473";

/** Official Google Play and App Store badges. The Play asset includes its own padding, so it is taller. */
export function StoreBadges({
  playContent,
  iosContent,
}: {
  playContent: string;
  iosContent: string;
}) {
  return (
    <div className="store-badges">
      <a href={withUtm(SITE.stores.android, playContent)} target="_blank" rel="noopener noreferrer">
        <img className="play" src="/home/google-play-badge.png" alt="Get it on Google Play" />
      </a>
      <a href={withUtm(APP_STORE, iosContent)} target="_blank" rel="noopener noreferrer">
        <img className="appstore" src="/home/app-store-badge.svg" alt="Download on the App Store" />
      </a>
    </div>
  );
}
