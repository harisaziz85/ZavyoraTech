import React from 'react';
import { motion } from 'framer-motion';

export default function WorkflowSection() {
  // 7 nodes on sinusoidal wave:
  // Coordinates tuned inside 1400x480 coordinate space
  const steps = [
    { title: "Requirements & Analysis", x: 140, y: 150, isTop: true, delay: 0.2 },
    { title: "Project Planning", x: 326, y: 350, isTop: false, delay: 0.6 },
    { title: "UI/UX Design", x: 513, y: 150, isTop: true, delay: 1.0 },
    { title: "Coding & Implementation", x: 700, y: 350, isTop: false, delay: 1.4 },
    { title: "QA Testing", x: 886, y: 150, isTop: true, delay: 1.8 },
    { title: "Deployment", x: 1073, y: 350, isTop: false, delay: 2.2 },
    { title: "Maintenance", x: 1260, y: 150, isTop: true, delay: 2.6 },
  ];

  // Smooth sinusoidal wave curve passing through nodes
  const pathData = "M 140 150 C 220 150, 246 350, 326 350 C 406 350, 433 150, 513 150 C 593 150, 620 350, 700 350 C 780 350, 806 150, 886 150 C 966 150, 993 350, 1073 350 C 1153 350, 1180 150, 1260 150";

  return (
    <section id="workflow" className="relative z-10 w-full px-[2%] py-24 flex flex-col items-center overflow-hidden">
      
      {/* Background Glows */}
      <div className="absolute left-[10%] top-[30%] w-[500px] h-[500px] bg-[#00A7E1]/10 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute right-[10%] bottom-[20%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[180px] pointer-events-none" />

      {/* Heading: OUR WORK FLOW in Varino font */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="flex flex-col items-center text-center mb-16 sm:mb-20"
      >
        <h2 className="font-varino text-[26px] sm:text-[38px] lg:text-[54px] xl:text-[64px] alright-title-gradient uppercase tracking-wide mb-3">
          OUR WORK FLOW
        </h2>
        <p className="text-[14px] sm:text-[16px] xl:text-[18px] text-center font-light text-slate-300 w-11/12 md:w-8/12 xl:w-7/12 leading-relaxed">
          From initial blueprint and architecture to agile sprints, automated QA, and high-velocity cloud deployment.
        </p>
      </motion.div>

      {/* Main Interactive Animated Sinusoidal Workflow Container */}
      <div className="relative w-full max-w-7xl mx-auto flex items-center justify-center py-4">
        
        {/* Dynamic Responsive SVG Wave Canvas with embedded SVG Watermark text */}
        <div className="relative w-full overflow-x-auto lg:overflow-visible py-4">
          <svg
            viewBox="0 0 1400 480"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-[1000px] sm:w-[1150px] lg:w-full h-auto mx-auto overflow-visible select-none"
          >
            <defs>
              <linearGradient id="waveGlowGradient" x1="0" y1="0" x2="1400" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#00A7E1" />
                <stop offset="50%" stopColor="#00E5FF" />
                <stop offset="100%" stopColor="#00A7E1" />
              </linearGradient>

              <filter id="waveGlowFilter" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="6" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Giant Background Watermark Text "WORKFLOW": perfectly scaled within SVG coordinates */}
            <text
              x="700"
              y="285"
              textAnchor="middle"
              dominantBaseline="middle"
              fill="none"
              stroke="rgba(255, 255, 255, 0.08)"
              strokeWidth="2.5"
              fontFamily="Varino, 'Space Grotesk', sans-serif"
              fontSize="125"
              fontWeight="900"
              letterSpacing="0.06em"
              className="pointer-events-none"
            >
              WORKFLOW
            </text>

            {/* Base Faint Trail Path */}
            <path
              d={pathData}
              stroke="rgba(0, 167, 225, 0.2)"
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
            />

            {/* Glowing Active Drawn Path - Animated on Viewport Entry */}
            <motion.path
              d={pathData}
              stroke="url(#waveGlowGradient)"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
              filter="url(#waveGlowFilter)"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 2.8, ease: [0.4, 0, 0.2, 1] }}
            />

            {/* 7 Workflow Step Nodes (Circles & Labels) */}
            {steps.map((step, index) => (
              <g key={index}>
                {/* Node Outer Pulsing Cyan Ring */}
                <motion.circle
                  cx={step.x}
                  cy={step.y}
                  r="24"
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
                  r="16"
                  fill="#030712"
                  stroke="#00A7E1"
                  strokeWidth="3"
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: step.delay }}
                />

                {/* Node Solid White Core Dot */}
                <motion.circle
                  cx={step.x}
                  cy={step.y}
                  r="7"
                  fill="#FFFFFF"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: step.delay + 0.1 }}
                />

                {/* Step Title Label positioned above or below node */}
                <motion.text
                  x={step.x}
                  y={step.isTop ? step.y - 42 : step.y + 52}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="15"
                  fontWeight="600"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                  letterSpacing="0.02em"
                  initial={{ opacity: 0, y: step.isTop ? -10 : 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: step.delay + 0.2 }}
                  className="select-none"
                >
                  {step.title}
                </motion.text>
              </g>
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}
