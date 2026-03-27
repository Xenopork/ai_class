"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Check, Sparkles, ArrowRight, Heart } from "lucide-react"

const plans = [
  {
    name: "輕鬆自學",
    price: "NT$ 12,800",
    period: "一次付清",
    description: "適合有自學能力、喜歡自己安排進度的你",
    features: [
      "完整 8 週課程影片",
      "所有範例與素材",
      "Discord 學員社群",
      "課程終身更新",
      "結業證書",
    ],
    highlighted: false,
    bgColor: "bg-card",
  },
  {
    name: "專業陪伴",
    price: "NT$ 24,800",
    period: "一次付清",
    description: "最受歡迎！有老師陪伴的完整學習體驗",
    features: [
      "輕鬆自學全部內容",
      "8 週直播互動課程",
      "作業批改與回饋",
      "2 次一對一諮詢",
      "專屬學習夥伴配對",
      "優先解答提問",
    ],
    highlighted: true,
    bgColor: "bg-primary/5",
  },
  {
    name: "企業培訓",
    price: "聯繫我們",
    period: "客製化報價",
    description: "為企業量身打造的團隊培訓方案",
    features: [
      "專業陪伴全部內容",
      "客製化課程內容",
      "現場/線上企業內訓",
      "專案輔導服務",
      "企業專屬社群",
      "優先技術支援",
    ],
    highlighted: false,
    bgColor: "bg-card",
  },
]

export function PricingSection() {
  return (
    <section className="py-24 md:py-32 bg-secondary/30">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block text-primary text-sm font-semibold tracking-wider uppercase mb-4 px-4 py-1.5 rounded-full bg-primary/10">
            方案與價格
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            選擇適合你的學習方式
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            投資自己，是最值得的投資。早鳥報名享 85 折優惠！
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative p-8 rounded-3xl border ${
                plan.highlighted
                  ? "border-primary shadow-xl shadow-primary/10"
                  : "border-border"
              } ${plan.bgColor}`}
            >
              {/* Popular Badge */}
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-primary text-primary-foreground text-sm font-medium">
                    <Heart className="w-4 h-4 fill-current" />
                    最多人選擇
                  </div>
                </div>
              )}

              {/* Plan Name */}
              <h3 className="text-xl font-semibold text-foreground mb-2">{plan.name}</h3>
              <p className="text-sm text-muted-foreground mb-6">{plan.description}</p>

              {/* Price */}
              <div className="mb-6">
                <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                <span className="text-muted-foreground ml-2">{plan.period}</span>
              </div>

              {/* CTA */}
              <Button
                className={`w-full mb-8 rounded-full ${
                  plan.highlighted 
                    ? "" 
                    : "bg-foreground text-background hover:bg-foreground/90"
                }`}
                size="lg"
              >
                {plan.name === "企業培訓" ? "聯繫我們" : "立即報名"}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>

              {/* Features */}
              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Money Back Guarantee */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center p-6 rounded-2xl bg-card border border-border"
        >
          <div className="flex items-center justify-center gap-2 text-foreground font-medium mb-2">
            <Sparkles className="w-5 h-5 text-primary" />
            7 天無條件退費保證
          </div>
          <p className="text-muted-foreground text-sm">
            如果課程不適合你，7 天內全額退款，完全零風險
          </p>
        </motion.div>
      </div>
    </section>
  )
}
