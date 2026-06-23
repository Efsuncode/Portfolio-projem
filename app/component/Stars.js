"use client";
import { useEffect, useState } from "react";

export default function Stars() {
  const [stars, setStars] = useState([]);

  useEffect(() => {
    // Generate 150 stars with random drift vectors and prominent sizes
    const generatedStars = Array.from({ length: 150 }).map((_, i) => {
      const size = Math.random() * 3 + 1.5; // 1.5px to 4.5px (larger, more prominent)
      
      // Calculate random translation distances for the drift animation (up to 200px in any direction)
      const tx = (Math.random() - 0.5) * 200;
      const ty = (Math.random() - 0.5) * 200;
      
      return {
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        size,
        tx: `${tx}px`,
        ty: `${ty}px`,
        duration: Math.random() * 3 + 2, // 2s to 5s twinkle cycle
        driftDuration: Math.random() * 20 + 15, // 15s to 35s drift cycle
        delay: Math.random() * 5, // random start offset
      };
    });
    setStars(generatedStars);
  }, []);

  return (
    <div className="hidden dark:block fixed inset-0 pointer-events-none z-0 overflow-hidden bg-transparent">
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute"
          style={{
            left: star.left,
            top: star.top,
            width: `${star.size}px`,
            height: `${star.size}px`,
            // Set custom properties for CSS variables used in drift animation
            "--tx": star.tx,
            "--ty": star.ty,
            // Drift animation on the parent container moves the star slowly across the screen
            animation: `drift ${star.driftDuration}s ease-in-out infinite alternate`,
          }}
        >
          {/* Inner div handles the glowing twinkle effect independently */}
          <div
            className="w-full h-full rounded-full bg-white shadow-sm"
            style={{
              animation: `twinkle ${star.duration}s ease-in-out infinite ${star.delay}s`,
            }}
          />
        </div>
      ))}
      
      {/* A couple of extremely subtle, large blurry orbs for deep space feel */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-brand-primary/10 rounded-full blur-[120px] -z-10 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[120px] -z-10 animate-pulse" style={{ animationDelay: "2s" }}></div>
    </div>
  );
}
