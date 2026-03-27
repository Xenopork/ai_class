"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, Calendar, Users, Heart } from "lucide-react"

export function CTASection() {
  return (
    <section id="contact" className="py-24 md:py-32 relative overflow-hidden bg-secondary/30">
      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-8">
            <Calendar className="w-4 h-4" />
            <span className="text-sm font-medium">下一梯次：2024 年 4 月開課</span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            準備好開始你的
            <br />
            <span className="text-primary">AI 學習之旅</span>了嗎？
          </h2>

          {/* Subtext */}
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            不用擔心跟不上，我們會用最親切的方式陪伴你學習。
            <br />
            加入 1,200+ 學員的行列，一起輕鬆掌握 AI 魔法！
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <Button size="lg" className="text-base px-8 py-6 gap-2 group rounded-full">
              免費試聽課程
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="text-base px-8 py-6 gap-2 rounded-full">
              預約免費諮詢
            </Button>
          </div>

          {/* Social Proof */}
          <div className="flex items-center justify-center gap-2 text-muted-foreground">
            <Heart className="w-4 h-4 text-accent fill-accent" />
            <span className="text-sm">已有 523 位學員報名，滿意度高達 98%</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
