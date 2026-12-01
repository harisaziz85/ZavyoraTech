import React from 'react';
import { motion } from 'framer-motion';

export default function WorkflowSection() {
  // 7 nodes on a responsive sinusoidal wave inside 1200x470 viewBox
  // Scales cleanly down to any mobile screen width with zero horizontal overflow
  const steps = [
    { lines: ["Requirements", "& Analysis"], x: 110, y: 155, isTop: true, delay: 0.15 },
    { lines: ["Project", "Planning"], x: 273, y: 315, isTop: false, delay: 0.45 },
    { lines: ["UI/UX", "Design"], x: 436, y: 155, isTop: true, delay: 0.75 },
    { lines: ["Coding &", "Implementation"], x: 600, y: 315, isTop: false, delay: 1.05 },
    { lines: ["QA", "Testing"], x: 763, y: 155, isTop: true, delay: 1.35 },
    { lines: ["Deployment"], x: 926, y: 315, isTop: false, delay: 1.65 },
    { lines: ["Maintenance"], x: 1090, y: 155, isTop: true, delay: 1.95 },
  ];

  // Smooth sinusoidal wave curve passing symmetrically through all 7 nodes
  const pathData =
    "M 110 155 C 192 155, 192 315, 273 315 C 355 315, 355 155, 436 155 C 518 155, 518 315, 600 315 C 682 315, 682 155, 763 155 C 845 155, 845 315, 926 315 C 1008 315, 1008 155, 1090 155";

  return (
    <section id="workflow" className="relative z-10 w-full px-3 sm:px-[2%] py-16 sm:py-24 flex flex-col items-center overflow-hidden">
      
      {/* Background Glows */}
      <div className="absolute left-[10%] top-[30%] w-[500px] h-[500px] bg-[#00A7E1]/10 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute right-[10%] bottom-[20%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[180px] pointer-events-none" />

      {/* Heading: OUR WORK FLOW in Varino font */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="flex flex-col items-center text-center mb-10 sm:mb-16"
      >
        <h2 className="font-varino text-[26px] sm:text-[38px] lg:text-[54px] xl:text-[64px] alright-title-gradient uppercase tracking-wide mb-3">
          OUR WORK FLOW
        </h2>
        <p className="text-[14px] sm:text-[16px] xl:text-[18px] text-center font-light text-slate-300 w-11/12 md:w-8/12 xl:w-7/12 leading-relaxed">
          From initial blueprint and architecture to agile sprints, automated QA, and high-velocity cloud deployment.
        </p>
      </motion.div>

      {/* Main Responsive Sinusoidal Workflow Canvas (Scales cleanly with zero horizontal scroll on mobile) */}
      <div className="relative w-full max-w-7xl mx-auto flex items-center justify-center py-2 sm:py-4">
        <div className="relative w-full">
          <svg
            viewBox="0 0 1200 470"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMidYMid meet"
            className="w-full h-auto block mx-auto select-none"
          >
            <defs>
              <linearGradient id="waveGlowGradient" x1="110" y1="0" x2="1090" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#00A7E1" />
                <stop offset="50%" stopColor="#00E5FF" />
                <stop offset="100%" stopColor="#00A7E1" />
              </linearGradient>

              <filter id="waveGlowFilter" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Giant Background Watermark Text "WORKFLOW" */}
            <text
              x="600"
              y="245"
              textAnchor="middle"
              dominantBaseline="middle"
              fill="none"
              stroke="rgba(255, 255, 255, 0.08)"
              strokeWidth="2.5"
              fontFamily="Varino, 'Space Grotesk', sans-serif"
              fontSize="112"
              fontWeight="900"
              letterSpacing="0.06em"
              className="pointer-events-none"
            >
              WORKFLOW
            </text>

            {/* Base Faint Trail Path */}
            <path
              d={pathData}
              stroke="rgba(0, 167, 225, 0.22)"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />

            {/* Glowing Active Drawn Path - Animated on Viewport Entry */}
            <motion.path
              d={pathData}
              stroke="url(#waveGlowGradient)"
              strokeWidth="4.5"
              strokeLinecap="round"
              fill="none"
              filter="url(#waveGlowFilter)"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 2.4, ease: [0.4, 0, 0.2, 1] }}
            />

            {/* 7 Workflow Step Nodes (Circles & Scaled Responsive Labels) */}
            {steps.map((step, index) => {
              const isMultiLine = step.lines.length > 1;
              const startY = step.isTop
                ? (isMultiLine ? step.y - 84 : step.y - 54)
                : (isMultiLine ? step.y + 66 : step.y + 72);

              return (
                <g key={index}>
                  {/* Node Outer Pulsing Cyan Ring */}
                  <motion.circle
                    cx={step.x}
                    cy={step.y}
                    r="26"
                    fill="#00A7E1"
                    fillOpacity="0.18"
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: step.delay }}
                  />

                  <motion.circle
                    cx={step.x}
                    cy={step.y}
                    r="17"
                    fill="#030712"
                    stroke="#00A7E1"
                    strokeWidth="3.5"
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: step.delay }}
                  />

                  {/* Node Solid White Core Dot */}
                  <motion.circle
                    cx={step.x}
                    cy={step.y}
                    r="7.5"
                    fill="#FFFFFF"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: step.delay + 0.1 }}
                  />

                  {/* Step Title Label positioned above or below node — responsive font size stays legible on mobile without overflow */}
                  <motion.text
                    x={step.x}
                    y={startY}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontWeight="600"
                    fontFamily="'Plus Jakarta Sans', sans-serif"
                    letterSpacing="0.01em"
                    initial={{ opacity: 0, y: step.isTop ? -10 : 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55, delay: step.delay + 0.15 }}
                    className="select-none text-[26px] sm:text-[20px] lg:text-[16px]"
                  >
                    {step.lines.map((line, lineIdx) => (
                      <tspan
                        key={lineIdx}
                        x={step.x}
                        dy={lineIdx === 0 ? 0 : '1.25em'}
                      >
                        {line}
                      </tspan>
                    ))}
                  </motion.text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </section>
  );
}
