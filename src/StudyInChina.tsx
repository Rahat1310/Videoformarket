import { Audio } from "@remotion/media";
import { loadFont as loadManrope } from "@remotion/google-fonts/Manrope";
import { loadFont as loadBodoni } from "@remotion/google-fonts/BodoniModa";
import {
  AbsoluteFill,
  CanvasImage,
  Easing,
  Interactive,
  Track,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

loadManrope("normal", { weights: ["400", "600", "800"], subsets: ["latin"] });
loadBodoni("italic", { weights: ["400"], subsets: ["latin"] });

const OpeningInner = () => {
  const frame = useCurrentFrame();
  return (
    <>
      <Interactive.Div
        name="Opening eyebrow"
        style={{
          position: "absolute",
          left: 84,
          top: 155,
          fontSize: 28,
          letterSpacing: 6,
          fontWeight: 600,
          opacity: interpolate(frame, [0, 12], [0, 1], {
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        A WORLD OF POSSIBILITY
      </Interactive.Div>
      <div
        style={{
          position: "absolute",
          left: 74,
          top: 245,
          overflow: "hidden",
          width: 950,
          height: 230,
        }}
      >
        <Interactive.Div
          name="Study title"
          style={{
            fontSize: 200,
            lineHeight: 1.05,
            letterSpacing: -12,
            fontWeight: 800,
            translate: interpolate(frame, [0, 23], ["0px 240px", "0px 0px"], {
              easing: Easing.bezier(0.16, 1, 0.3, 1),
              extrapolateRight: "clamp",
              extrapolateLeft: "clamp",
            }),
          }}
        >
          STUDY
        </Interactive.Div>
      </div>
      <Interactive.Div
        name="Editorial in"
        style={{
          position: "absolute",
          left: 785,
          top: 322,
          fontFamily: "Bodoni Moda",
          fontStyle: "italic",
          color: "#d9352c",
          fontSize: 148,
          rotate: "-10deg",
          opacity: interpolate(frame, [8, 24], [0, 1], {
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [8, 28], [0.5, 1], {
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            output: "perceptual-scale",
          }),
        }}
      >
        in
      </Interactive.Div>
      <div
        style={{
          position: "absolute",
          left: 70,
          top: 459,
          width: 950,
          height: 270,
          overflow: "hidden",
        }}
      >
        <Interactive.Div
          name="China title"
          style={{
            color: "#d9352c",
            fontSize: 238,
            lineHeight: 1,
            letterSpacing: -18,
            fontWeight: 800,
            translate: interpolate(frame, [12, 36], ["0px 280px", "0px 0px"], {
              easing: Easing.bezier(0.16, 1, 0.3, 1),
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          CHINA
        </Interactive.Div>
      </div>
      <Interactive.Div
        name="Architectural frame"
        style={{
          position: "absolute",
          left: 84,
          top: 771,
          width: 912,
          height: 862,
          borderRadius: "456px 456px 16px 16px",
          overflow: "hidden",
          backgroundColor: "#142426",
          translate: interpolate(frame, [14, 43], ["0px 210px", "0px 0px"], {
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          opacity: interpolate(frame, [14, 28], [0, 1], {
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <CanvasImage
          name="Shanghai skyline"
          src={staticFile("assets/shanghai.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "43% center",
            scale: interpolate(frame, [0, 96], [1.22, 1.04], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              output: "perceptual-scale",
            }),
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(transparent 55%, rgba(8,20,22,.65))",
          }}
        />
        <Interactive.Div
          name="Skyline caption"
          style={{
            position: "absolute",
            left: 43,
            bottom: 42,
            color: "#f6f1e7",
            fontSize: 28,
            letterSpacing: 3,
          }}
        >
          BIG IDEAS. NEW HORIZONS.
        </Interactive.Div>
      </Interactive.Div>
      <Interactive.Div
        name="Orbit ring"
        style={{
          position: "absolute",
          left: 42,
          top: 741,
          width: 995,
          height: 935,
          border: "2px solid #d9352c",
          borderRadius: "50%",
          rotate: interpolate(frame, [0, 96], ["-17deg", "9deg"], {
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [22, 48], [0.7, 1], {
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            output: "perceptual-scale",
          }),
          opacity: interpolate(frame, [22, 42], [0, 0.65], {
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          pointerEvents: "none",
        }}
      />
      <Interactive.Div
        name="Forward seal"
        style={{
          position: "absolute",
          right: 62,
          top: 1294,
          width: 182,
          height: 182,
          borderRadius: "50%",
          backgroundColor: "#d9352c",
          color: "#f6f1e7",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 112,
          fontWeight: 400,
          rotate: interpolate(frame, [28, 60], ["-70deg", "0deg"], {
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [28, 50], [0.1, 1], {
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            output: "perceptual-scale",
          }),
        }}
      >
        ↗
      </Interactive.Div>
    </>
  );
};

export const Opening = Interactive.create({
  Component: OpeningInner,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});

const ExperienceInner = () => {
  const frame = useCurrentFrame();
  return (
    <>
      <Interactive.Div
        name="Experience eyebrow"
        style={{
          position: "absolute",
          top: 155,
          left: 84,
          color: "#d8d3bf",
          fontSize: 28,
          letterSpacing: 5,
        }}
      >
        MORE THAN A DEGREE
      </Interactive.Div>
      <Interactive.Div
        name="Campus photograph frame"
        style={{
          position: "absolute",
          left: 84,
          top: 825,
          width: 912,
          height: 720,
          borderRadius: "4px 230px 4px 4px",
          overflow: "hidden",
          rotate: interpolate(frame, [0, 36], ["7deg", "-2deg"], {
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [0, 30], ["200px 120px", "0px 0px"], {
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <CanvasImage
          name="Tsinghua campus"
          src={staticFile("assets/campus.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            scale: interpolate(frame, [0, 96], [1.2, 1.02], {
              easing: Easing.bezier(0.16, 1, 0.3, 1),
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              output: "perceptual-scale",
            }),
          }}
        />
      </Interactive.Div>
      <div
        style={{
          position: "absolute",
          left: 78,
          top: 274,
          width: 950,
          height: 192,
          overflow: "hidden",
        }}
      >
        <Interactive.Div
          name="Learn headline"
          style={{
            fontSize: 168,
            letterSpacing: -9,
            fontWeight: 800,
            lineHeight: 1.08,
            color: "#f6f1e7",
            translate: interpolate(frame, [0, 22], ["0px 200px", "0px 0px"], {
              easing: Easing.bezier(0.16, 1, 0.3, 1),
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          Learn.
        </Interactive.Div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 78,
          top: 452,
          width: 950,
          height: 192,
          overflow: "hidden",
        }}
      >
        <Interactive.Div
          name="Explore headline"
          style={{
            fontSize: 168,
            letterSpacing: -9,
            fontWeight: 800,
            lineHeight: 1.08,
            color: "#f6f1e7",
            translate: interpolate(frame, [6, 30], ["0px 200px", "0px 0px"], {
              easing: Easing.bezier(0.16, 1, 0.3, 1),
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          Explore.
        </Interactive.Div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 624,
          width: 950,
          height: 200,
          overflow: "hidden",
        }}
      >
        <Interactive.Div
          name="Become headline"
          style={{
            fontFamily: "Bodoni Moda",
            fontStyle: "italic",
            fontSize: 164,
            letterSpacing: -7,
            lineHeight: 1.1,
            color: "#e2eaa3",
            translate: interpolate(frame, [12, 38], ["0px 210px", "0px 0px"], {
              easing: Easing.bezier(0.16, 1, 0.3, 1),
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          Become.
        </Interactive.Div>
      </div>
      <Interactive.Div
        name="Campus location tag"
        style={{
          position: "absolute",
          left: 108,
          top: 1460,
          backgroundColor: "#f6f1e7",
          color: "#17312d",
          padding: "16px 25px",
          fontSize: 26,
          letterSpacing: 2,
          rotate: "-2deg",
          opacity: interpolate(frame, [26, 42], [0, 1], {
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        A NEW POINT OF VIEW ↗
      </Interactive.Div>
      <Interactive.Div
        name="Spark accent"
        style={{
          position: "absolute",
          right: 66,
          top: 284,
          color: "#e2eaa3",
          fontSize: 160,
          lineHeight: 1,
          rotate: interpolate(frame, [0, 96], ["-30deg", "90deg"], {
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [15, 36], [0.1, 1], {
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            output: "perceptual-scale",
          }),
        }}
      >
        ✳
      </Interactive.Div>
      <Interactive.Div
        name="Experience footer"
        style={{
          position: "absolute",
          left: 84,
          top: 1637,
          color: "#f6f1e7",
          fontSize: 39,
          letterSpacing: -1,
          opacity: interpolate(frame, [30, 47], [0, 1], {
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Find your place. Expand your world.
      </Interactive.Div>
    </>
  );
};

export const Experience = Interactive.create({
  Component: ExperienceInner,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});

const FinaleInner = () => {
  const frame = useCurrentFrame();
  return (
    <>
      <Interactive.Div
        name="Final eyebrow"
        style={{
          position: "absolute",
          top: 155,
          left: 84,
          color: "#f6f1e7",
          fontSize: 28,
          letterSpacing: 5,
        }}
      >
        THE FUTURE LOOKS DIFFERENT HERE
      </Interactive.Div>
      <div
        style={{
          position: "absolute",
          top: 306,
          left: 76,
          width: 940,
          height: 185,
          overflow: "hidden",
        }}
      >
        <Interactive.Div
          name="Your next title"
          style={{
            fontSize: 143,
            fontWeight: 800,
            lineHeight: 1.15,
            color: "#f6f1e7",
            letterSpacing: -9,
            translate: interpolate(frame, [0, 24], ["0px 190px", "0px 0px"], {
              easing: Easing.bezier(0.16, 1, 0.3, 1),
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          Your next
        </Interactive.Div>
      </div>
      <Interactive.Div
        name="Chapter title"
        style={{
          position: "absolute",
          top: 455,
          left: 82,
          fontFamily: "Bodoni Moda",
          fontStyle: "italic",
          fontSize: 168,
          lineHeight: 1.1,
          color: "#f6f1e7",
          letterSpacing: -7,
          translate: interpolate(frame, [6, 33], ["160px 0px", "0px 0px"], {
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          opacity: interpolate(frame, [6, 25], [0, 1], {
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        chapter.
      </Interactive.Div>
      <Interactive.Div
        name="Underline flourish"
        style={{
          position: "absolute",
          left: 86,
          top: 658,
          width: 736,
          height: 4,
          backgroundColor: "#e2eaa3",
          transformOrigin: "left",
          scale: interpolate(frame, [20, 43], ["0 1", "1 1"], {
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />
      <Interactive.Div
        name="Final campus arch"
        style={{
          position: "absolute",
          left: 266,
          top: 760,
          width: 548,
          height: 624,
          borderRadius: "274px 274px 8px 8px",
          overflow: "hidden",
          backgroundColor: "#15302c",
          scale: interpolate(frame, [4, 36], [0.72, 1], {
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            output: "perceptual-scale",
          }),
          rotate: interpolate(frame, [4, 42], ["8deg", "0deg"], {
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <CanvasImage
          name="Final Shanghai photograph"
          src={staticFile("assets/shanghai.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "38% center",
            scale: interpolate(frame, [0, 108], [1.15, 1], {
              easing: Easing.bezier(0.16, 1, 0.3, 1),
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              output: "perceptual-scale",
            }),
          }}
        />
      </Interactive.Div>
      <Interactive.Div
        name="Final starts here"
        style={{
          position: "absolute",
          top: 1417,
          left: 84,
          width: 912,
          textAlign: "center",
          fontSize: 58,
          color: "#f6f1e7",
          letterSpacing: -2,
          opacity: interpolate(frame, [25, 43], [0, 1], {
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [25, 46], ["0px 40px", "0px 0px"], {
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Starts here.
      </Interactive.Div>
      <Interactive.Div
        name="Study in China closing banner"
        style={{
          position: "absolute",
          left: 84,
          top: 1546,
          width: 912,
          height: 125,
          backgroundColor: "#f6f1e7",
          color: "#d9352c",
          borderRadius: 70,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 47px",
          boxSizing: "border-box",
          fontSize: 43,
          fontWeight: 800,
          letterSpacing: -1,
          translate: interpolate(frame, [30, 53], ["0px 100px", "0px 0px"], {
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          opacity: interpolate(frame, [30, 48], [0, 1], {
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        STUDY IN CHINA <span style={{ fontSize: 70, fontWeight: 400 }}>↗</span>
      </Interactive.Div>
      <Interactive.Div
        name="Left orbital line"
        style={{
          position: "absolute",
          left: 150,
          top: 707,
          width: 780,
          height: 730,
          borderRadius: "50%",
          border: "2px solid #f6f1e7",
          opacity: 0.4,
          rotate: interpolate(frame, [0, 108], ["25deg", "-15deg"], {
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />
      <Interactive.Div
        name="Final spark"
        style={{
          position: "absolute",
          left: 132,
          top: 855,
          fontSize: 150,
          color: "#e2eaa3",
          rotate: interpolate(frame, [0, 108], ["0deg", "100deg"], {
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [15, 42], [0.1, 1], {
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            output: "perceptual-scale",
          }),
        }}
      >
        ✳
      </Interactive.Div>
    </>
  );
};

export const Finale = Interactive.create({
  Component: FinaleInner,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});

const FinishingLayers = () => {
  const frame = useCurrentFrame();
  return (
    <>
      {/* Procedural registration marks and paper texture form one decorative layer. */}
      <svg
        width={1080}
        height={1920}
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: 0.1,
        }}
      >
        <filter id="grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect
          width={1080}
          height={1920}
          filter="url(#grain)"
          opacity="0.42"
          style={{ mixBlendMode: "multiply" }}
        />
      </svg>
      <div
        style={{
          position: "absolute",
          bottom: 154,
          left: 84,
          right: 84,
          height: 2,
          backgroundColor: "rgba(128,128,110,.35)",
        }}
      >
        <div
          style={{
            width: `${(frame / 299) * 100}%`,
            height: 2,
            backgroundColor: frame < 96 ? "#d9352c" : "#e2eaa3",
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          left: 84,
          bottom: 105,
          right: 84,
          display: "flex",
          justifyContent: "space-between",
          fontSize: 23,
          fontFamily: "Manrope",
          letterSpacing: 3,
          color: frame < 96 ? "#18302c" : "#f6f1e7",
        }}
      >
        <span>GO FURTHER.</span>
        <span>CHINA / 01</span>
      </div>
      <Interactive.Div
        name="First red wipe"
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "#d9352c",
          translate: interpolate(
            frame,
            [88, 96, 108],
            ["0px 1920px", "0px 0px", "0px -1920px"],
            {
              easing: Easing.bezier(0.65, 0, 0.35, 1),
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            },
          ),
        }}
      />
      <Interactive.Div
        name="Second ivory wipe"
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "#f6f1e7",
          translate: interpolate(
            frame,
            [184, 192, 204],
            ["1080px 0px", "0px 0px", "-1080px 0px"],
            {
              easing: Easing.bezier(0.65, 0, 0.35, 1),
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            },
          ),
        }}
      />
    </>
  );
};

export const StudyInChina = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#f6f1e7",
        fontFamily: "Manrope",
        color: "#18302c",
        overflow: "hidden",
      }}
    >
      <Track name="Scenes">
        <Opening
          name="01 — Study in China"
          durationInFrames={3.2 * fps}
          style={{ backgroundColor: "#f6f1e7" }}
        />
        <Experience
          name="02 — Learn Explore Become"
          from={3.2 * fps}
          durationInFrames={3.2 * fps}
          style={{ backgroundColor: "#18302c" }}
        />
        <Finale
          name="03 — Your next chapter"
          from={6.4 * fps}
          durationInFrames={3.6 * fps}
          style={{ backgroundColor: "#d9352c" }}
        />
      </Track>
      <FinishingLayers />
      <Track name="Original score">
        <Audio
          name="Custom electronic score and transitions"
          src={staticFile("assets/first-chapter.wav")}
          volume={0.7}
        />
      </Track>
    </AbsoluteFill>
  );
};
