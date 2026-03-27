"use client"

import { motion } from "framer-motion"
import { MessageCircle, Palette, Code, Zap, ChevronRight, CheckCircle2 } from "lucide-react"
import { useState } from "react"

const stages = [
  {
    id: 1,
    title: "AI 基礎與對話藝術",
    subtitle: "第一階段",
    weeks: "第 1-2 週",
    icon: MessageCircle,
    image: "/images/stage-llm.jpg",
    color: "from-primary/20 to-primary/5",
    borderColor: "border-primary/30",
    bgColor: "bg-primary/5",
    topics: [
      {
        week: "第 1 週：歡迎來到 AI 時代",
        items: [
          "AI 的演進史：從機器學習到生成式 AI",
          "核心原理解析：什麼是 Transformer 模型？Token 又是什麼？",
          "主流模型概覽：ChatGPT (GPT-4), Claude 3, Gemini, Llama 3",
        ],
      },
      {
        week: "第 2 週：精準指令工程 (Prompt Engineering)",
        items: [
          "結構化指令法：角色定位、背景資訊、任務說明、輸出限制",
          "進階技巧：Few-shot Prompting、Chain-of-Thought",
          "實戰：如何讓 AI 寫出不像 AI 寫的文案",
        ],
      },
    ],
  },
  {
    id: 2,
    title: "創意與視覺魔法",
    subtitle: "第二階段",
    weeks: "第 3-4 週",
    icon: Palette,
    image: "/images/stage-creative.jpg",
    color: "from-accent/20 to-accent/5",
    borderColor: "border-accent/30",
    bgColor: "bg-accent/5",
    topics: [
      {
        week: "第 3 週：視覺藝術生成 (AI Image Generation)",
        items: [
          "工具導覽：Midjourney 咒語技巧、DALL-E 3 整合應用",
          "開源王者 Stable Diffusion：模型安裝、LoRA 與 ControlNet 基礎",
          "版權與道德：AI 生成圖像的法律邊界",
        ],
      },
      {
        week: "第 4 週：音訊與影片生成 (Audio & Video AI)",
        items: [
          "影片生成：Runway Gen-2、Luma Dream Machine、Sora 趨勢",
          "語音克隆與音樂生成：Suno AI、ElevenLabs 應用",
          "實戰：用 AI 在一小時內完成一部短影音",
        ],
      },
    ],
  },
  {
    id: 3,
    title: "效率工具與知識管理",
    subtitle: "第三階段",
    weeks: "第 5-6 週",
    icon: Code,
    image: "/images/stage-coding.jpg",
    color: "from-chart-5/20 to-chart-5/5",
    borderColor: "border-chart-5/30",
    bgColor: "bg-chart-5/5",
    topics: [
      {
        week: "第 5 週：AI 輔助程式開發 (AI for Coding)",
        items: [
          "GitHub Copilot 與 Cursor：改變開發流程的 AI 編輯器",
          "Python 基礎：利用 AI 撰寫自動化腳本、數據處理",
          "API 串接基礎：如何調用 OpenAI API",
        ],
      },
      {
        week: "第 6 週：個人知識庫與 RAG 檢索",
        items: [
          "什麼是 RAG（檢索增強生成）？為什麼 AI 會胡說八道？",
          "工具實踐：Notion AI、NotebookLM、Obsidian 整合",
          "打造專屬於你的「第二大腦」",
        ],
      },
    ],
  },
  {
    id: 4,
    title: "自動化與職涯躍升",
    subtitle: "第四階段",
    weeks: "第 7-8 週",
    icon: Zap,
    image: "/images/stage-automation.jpg",
    color: "from-chart-4/20 to-chart-4/5",
    borderColor: "border-chart-4/30",
    bgColor: "bg-chart-4/5",
    topics: [
      {
        week: "第 7 週：AI 工作流自動化 (Workflow Automation)",
        items: [
          "無程式碼自動化：Zapier、Make 串接 AI 實現自動化回覆郵件",
          "客製化 GPTs：針對特定需求開發自己的 GPT 機器人",
          "企業轉型案例分析：AI 如何優化客服與行銷流程",
        ],
      },
      {
        week: "第 8 週：AI 倫理、偏見與職涯轉型",
        items: [
          "AI 的局限性：幻覺、數據隱私與安全",
          "如何在 AI 時代保持競爭力：從「執行者」轉型為「審核者與引導者」",
          "期末專題發表：展示你的 AI 整合解決方案",
        ],
      },
    ],
  },
]

export function CurriculumSection() {
  const [activeStage, setActiveStage] = useState(1)
  const currentStage = stages.find((s) => s.id === activeStage)!

  return (
    <section id="curriculum" className="py-24 md:py-32 relative">
      <div className="max-w-6xl mx-auto px-6 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block text-primary text-sm font-semibold tracking-wider uppercase mb-4 px-4 py-1.5 rounded-full bg-primary/10">
            課程大綱
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            8 週循序漸進學習旅程
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            從零開始，一步步帶你掌握 AI 工具，成為職場中的 AI 高手
          </p>
        </motion.div>

        {/* Stage Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {stages.map((stage) => (
            <button
              key={stage.id}
              onClick={() => setActiveStage(stage.id)}
              className={`flex items-center gap-2 px-5 py-3 rounded-full border transition-all duration-300 ${
                activeStage === stage.id
                  ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/20"
                  : "bg-card border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
              }`}
            >
              <stage.icon className="w-5 h-5" />
              <span className="font-medium">{stage.subtitle}</span>
            </button>
          ))}
        </motion.div>

        {/* Active Stage Content */}
        <motion.div
          key={activeStage}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="grid lg:grid-cols-2 gap-8"
        >
          {/* Image Card */}
          <div className="relative rounded-3xl overflow-hidden aspect-[4/3] lg:aspect-auto shadow-xl">
            <img
              src={currentStage.image}
              alt={currentStage.title}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <div className="inline-block text-sm font-medium mb-2 px-3 py-1 rounded-full bg-primary text-primary-foreground">
                {currentStage.weeks}
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-card">{currentStage.title}</h3>
            </div>
          </div>

          {/* Topics List */}
          <div className="space-y-6">
            {currentStage.topics.map((topic, i) => (
              <motion.div
                key={topic.week}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`p-6 rounded-2xl border ${currentStage.borderColor} ${currentStage.bgColor}`}
              >
                <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                  <ChevronRight className="w-5 h-5 text-primary" />
                  {topic.week}
                </h4>
                <ul className="space-y-3">
                  {topic.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-3 text-muted-foreground">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
