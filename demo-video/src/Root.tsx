import { Composition } from "remotion";
import { Promo } from "./Promo";
import { FPS, FULL, TEASER, total } from "./timeline";

export const Root = () => (
  <>
    <Composition id="Promo4x5" component={Promo} width={1080} height={1350} fps={FPS}
      durationInFrames={total(FULL)} defaultProps={{ variant: "full" as const }} />
    <Composition id="Promo16x9" component={Promo} width={1920} height={1080} fps={FPS}
      durationInFrames={total(FULL)} defaultProps={{ variant: "full" as const }} />
    <Composition id="Teaser4x5" component={Promo} width={1080} height={1350} fps={FPS}
      durationInFrames={total(TEASER)} defaultProps={{ variant: "teaser" as const }} />
  </>
);
