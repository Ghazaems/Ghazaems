import { LazyMotion, domAnimation } from "framer-motion";
import { createRoot } from "react-dom/client";
import { MusicPlayer } from "./components/ui/music-player";
import styles from "./player.generated.css";

const host = document.getElementById("footer-music");
if (host?.dataset.audio && host.dataset.cover) {
  const shadow = host.attachShadow({ mode: "open" });
  const style = document.createElement("style");
  style.textContent = styles;
  const mount = document.createElement("div");
  mount.className = "dark";
  shadow.append(style, mount);

  createRoot(mount).render(
    <LazyMotion features={domAnimation}>
      <MusicPlayer
        src={host.dataset.audio}
        coverArt={host.dataset.cover}
        className="w-full"
        trackLabel="Some Of Your Love by PARTYNEXTDOOR"
      />
    </LazyMotion>
  );
}
