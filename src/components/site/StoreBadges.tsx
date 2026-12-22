import { SITE } from "@/lib/site";
import { trackButtonClick } from "@/lib/tracking";
import { withUtm } from "@/lib/utm";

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
      <a
        href={withUtm(SITE.stores.android, playContent)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackButtonClick({ buttonLabel: "get it on google play", destination: "play_store" })}
      >
        <img className="play" src="/home/google-play-badge.png" alt="Get it on Google Play" />
      </a>
      <a
        href={withUtm(SITE.stores.ios, iosContent)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackButtonClick({ buttonLabel: "download on the app store", destination: "app_store" })}
      >
        <img className="appstore" src="/home/app-store-badge.svg" alt="Download on the App Store" />
      </a>
    </div>
  );
}
