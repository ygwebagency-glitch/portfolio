import { useCallback } from "react";
import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

const BackgroundEffects = () => {

  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  return (
    <>
      {/* Base Dark */}
      <div className="absolute inset-0 bg-[#0B0F19] -z-50"></div>

      {/* Purple Glow */}
      <div className="absolute top-[-200px] left-[-200px] w-[700px] h-[700px]
        bg-purple-600 opacity-30 rounded-full blur-[200px] -z-40"></div>

      {/* Blue Glow */}
      <div className="absolute bottom-[-200px] right-[-200px] w-[700px] h-[700px]
        bg-blue-600 opacity-30 rounded-full blur-[200px] -z-40"></div>

      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          background: { color: "transparent" },
          fpsLimit: 60,
          particles: {
            number: { value: 40 },
            size: { value: 2 },
            move: { enable: true, speed: 0.5 },
            opacity: { value: 0.5 },
            color: { value: ["#8B5CF6", "#3B82F6"] },
          },
        }}
        className="absolute inset-0 -z-30"
      />
    </>
  );
};

export default BackgroundEffects;