import { useEffect, useRef } from "react";

/**
 * Loads YouTube IFrame API and fires onEnded when video finishes.
 * Does not prove watch time — backend validates enrollment & order.
 */
export default function YouTubePlayer({ videoId, onEnded, title }) {
  const containerRef = useRef(null);
  const playerRef = useRef(null);
  const endedSent = useRef(false);

  useEffect(() => {
    endedSent.current = false;
    let cancelled = false;

    const createPlayer = () => {
      if (cancelled || !containerRef.current || !window.YT?.Player) return;
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch {
          /* ignore */
        }
        playerRef.current = null;
      }
      playerRef.current = new window.YT.Player(containerRef.current, {
        videoId,
        playerVars: {
          rel: 0,
          modestbranding: 1,
          playsinline: 1,
        },
        events: {
          onStateChange: (event) => {
            if (event.data === window.YT.PlayerState.ENDED && !endedSent.current) {
              endedSent.current = true;
              onEnded?.();
            }
          },
        },
      });
    };

    if (window.YT?.Player) {
      createPlayer();
    } else {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prev?.();
        createPlayer();
      };
      if (!document.getElementById("yt-iframe-api")) {
        const tag = document.createElement("script");
        tag.id = "yt-iframe-api";
        tag.src = "https://www.youtube.com/iframe_api";
        document.body.appendChild(tag);
      }
    }

    return () => {
      cancelled = true;
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch {
          /* ignore */
        }
        playerRef.current = null;
      }
    };
  }, [videoId, onEnded]);

  return (
    <div className="yt-player overflow-hidden rounded-2xl border border-border shadow-2xl">
      <div ref={containerRef} title={title || "Lesson video"} />
    </div>
  );
}
