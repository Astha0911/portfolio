import noiseTexture from "../../assets/textures/noise.svg";
import leafTexture from "../../assets/textures/leaf-pattern.svg";

const GrainOverlay = () => (
  <div
    className="grain-overlay"
    style={{
      backgroundImage: `url(${noiseTexture}), url(${leafTexture})`,
      backgroundRepeat: "repeat, no-repeat",
      backgroundSize: "160px 160px, 460px auto",
      backgroundPosition: "0 0, right -40px top 90px"
    }}
    aria-hidden="true"
  />
);

export default GrainOverlay;
