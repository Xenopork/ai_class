"use client"

import { motion } from "framer-motion"

const toolsRow1 = [
  { name: "ChatGPT", category: "對話" },
  { name: "Claude", category: "對話" },
  { name: "Gemini", category: "對話" },
  { name: "Midjourney", category: "繪圖" },
  { name: "DALL-E", category: "繪圖" },
  { name: "Stable Diffusion", category: "繪圖" },
  { name: "Runway", category: "影片" },
  { name: "Suno AI", category: "音樂" },
  { name: "ElevenLabs", category: "語音" },
  { name: "Cursor", category: "程式" },
  { name: "Notion AI", category: "效率" },
  { name: "Zapier", category: "自動化" },
  { name: "Make", category: "自動化" },
  { name: "Canva AI", category: "設計" },
  { name: "Copilot", category: "程式" },
  { name: "Perplexity", category: "搜尋" },
]

const toolsRow2 = [
  { name: "Perplexity", category: "搜尋" },
  { name: "Copilot", category: "程式" },
  { name: "Canva AI", category: "設計" },
  { name: "Make", category: "自動化" },
  { name: "Zapier", category: "自動化" },
  { name: "Notion AI", category: "效率" },
  { name: "Cursor", category: "程式" },
  { name: "ElevenLabs", category: "語音" },
  { name: "Suno AI", category: "音樂" },
  { name: "Runway", category: "影片" },
  { name: "Stable Diffusion", category: "繪圖" },
  { name: "DALL-E", category: "繪圖" },
  { name: "Midjourney", category: "繪圖" },
  { name: "Gemini", category: "對話" },
  { name: "Claude", category: "對話" },
  { name: "ChatGPT", category: "對話" },
]

export function ToolsSection() {
  return (
    <section className="py-24 md:py-32 overflow-hidden bg-secondary/20">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block text-primary text-sm font-semibold tracking-wider uppercase mb-4 px-4 py-1.5 rounded-full bg-primary/10">
            工具導覽
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            50+ 熱門 AI 工具一次學會
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            從文字、圖像到影音創作，涵蓋各領域最實用的 AI 工具
          </p>
        </motion.div>

        {/* Scrolling Tools */}
        <div className="relative">
          {/* Gradient Masks */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

          {/* First Row - Scroll Left */}
          <div className="mb-4 overflow-hidden">
            <motion.div
              className="flex gap-4"
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 30,
                  ease: "linear",
                },
              }}
            >
              {[...toolsRow1, ...toolsRow1].map((tool, i) => (
                <div
                  key={`row1-${tool.name}-${i}`}
                  className="flex-shrink-0 px-5 py-3 rounded-full border border-border bg-card flex items-center gap-3 hover:border-primary/50 transition-colors"
                >
                  <span className="text-xs text-primary font-medium px-2 py-0.5 rounded-full bg-primary/10">
                    {tool.category}
                  </span>
                  <span className="text-foreground font-medium">{tool.name}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Second Row - Scroll Right */}
          <div className="overflow-hidden">
            <motion.div
              className="flex gap-4"
              animate={{ x: ["-50%", "0%"] }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 25,
                  ease: "linear",
                },
              }}
            >
              {[...toolsRow2, ...toolsRow2].map((tool, i) => (
                <div
                  key={`row2-${tool.name}-${i}`}
                  className="flex-shrink-0 px-5 py-3 rounded-full border border-border bg-card flex items-center gap-3 hover:border-primary/50 transition-colors"
                >
                  <span className="text-xs text-accent font-medium px-2 py-0.5 rounded-full bg-accent/10">
                    {tool.category}
                  </span>
                  <span className="text-foreground font-medium">{tool.name}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
