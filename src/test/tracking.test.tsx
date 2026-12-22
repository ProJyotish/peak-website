import { afterEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { StoreBadges } from "@/components/site/StoreBadges";
import { TryTheAppCta } from "@/components/home/TryTheAppCta";
import { trackButtonClick } from "@/lib/tracking";

describe("trackButtonClick", () => {
  afterEach(() => {
    delete window.posthog;
    window.history.replaceState({}, "", "/");
  });

  it("captures button_click with expected PostHog properties", () => {
    const capture = vi.fn();
    window.posthog = { capture };
    window.history.replaceState({}, "", "/pooja-request");

    trackButtonClick({ buttonLabel: "try the app free", destination: "onelink" });

    expect(capture).toHaveBeenCalledWith("button_click", {
      button_label: "try the app free",
      destination: "onelink",
      platform: "web",
      source: "/pooja-request",
    });
  });

  it("no-ops safely when posthog is unavailable", () => {
    expect(() => trackButtonClick({ buttonLabel: "try the app free", destination: "onelink" })).not.toThrow();
  });

  it("fires button_click on StoreBadges clicks", () => {
    const capture = vi.fn();
    window.posthog = { capture };

    render(<StoreBadges playContent="get_play" iosContent="get_ios" />);

    fireEvent.click(screen.getByAltText("Get it on Google Play"));
    fireEvent.click(screen.getByAltText("Download on the App Store"));

    expect(capture).toHaveBeenNthCalledWith(1, "button_click", {
      button_label: "get it on google play",
      destination: "play_store",
      platform: "web",
      source: "/",
    });
    expect(capture).toHaveBeenNthCalledWith(2, "button_click", {
      button_label: "download on the app store",
      destination: "app_store",
      platform: "web",
      source: "/",
    });
  });

  it("fires button_click on TryTheAppCta clicks", () => {
    const capture = vi.fn();
    window.posthog = { capture };

    render(<TryTheAppCta />);
    fireEvent.click(screen.getByRole("link", { name: /try the app free/i }));

    expect(capture).toHaveBeenCalledWith("button_click", {
      button_label: "try the app free",
      destination: "web_app",
      platform: "web",
      source: "/",
    });
  });
});
