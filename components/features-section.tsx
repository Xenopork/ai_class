"use client"

import { motion } from "framer-motion"
import { 
  Lightbulb, 
  Users, 
  Trophy, 
  Clock, 
  Video, 
  MessageSquare,
  Heart,
  Headphones
} from "lucide-react"

const features = [
  {
    icon: Lightbulb,
    title: "零基礎友善",
    description: "不需要任何程式背景！我們從最基礎開始，用淺顯易懂的方式帶你入門",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Users,
    title: "小班互動教學",
    description: "每班限額 30 人，確保每位學員都能獲得充分的關注與指導",
    color: "bg-accent/10 text-accent",
  },
  {
    icon: Trophy,
    title: "實戰導向課程",
    description: "每週都有動手做的專案，從做中學，立即將知識轉化為技能",
    color: "bg-chart-5/10 text-chart-5",
  },
  {
    icon: Clock,
    title: "彈性學習時間",
    description: "錄影回放 + 直播互動，工作再忙也能跟上進度，隨時隨地學習",
    color: "bg-chart-4/10 text-chart-4",
  },
  {
    icon: Video,
    title: "終身課程更新",
    description: "AI 領域日新月異，課程內容持續更新，一次購買終身受益",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: MessageSquare,
    title: "溫暖學員社群",
    description: "加入專屬社群，與志同道合的夥伴一起學習、互相鼓勵",
    color: "bg-accent/10 text-accent",
  },
  {
    icon: Heart,
    title: "貼心助教服務",
    description: "有問題隨時發問，專業助教團隊 24 小時內回覆你的疑問",
    color: "bg-chart-5/10 text-chart-5",
  },
  {
    icon: Headphones,
    title: "一對一諮詢",
    description: "課程期間可預約講師諮詢，針對你的需求給予專業建議",
    color: "bg-chart-4/10 text-chart-4",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 md:py-32 bg-secondary/30">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block text-primary text-sm font-semibold tracking-wider uppercase mb-4 px-4 py-1.5 rounded-full bg-primary/10">
            課程特色
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            為什麼選擇我們？
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            我們不只教工具，更用心陪伴你的學習旅程
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group p-6 rounded-2xl border border-border bg-card hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1 transition-all duration-300"
            >
              <div className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center mb-4`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
