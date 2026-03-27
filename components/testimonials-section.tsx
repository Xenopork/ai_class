"use client"

import { motion } from "framer-motion"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "林欣怡",
    role: "行銷企劃 @ 電商公司",
    avatar: "LX",
    content:
      "上課前完全是 AI 小白，現在我可以用 AI 快速產出社群貼文、製作精美圖片，工作效率提升超多！講師解釋得很清楚，完全不會有壓力。",
    rating: 5,
    bgColor: "bg-primary/5",
  },
  {
    name: "陳雅婷",
    role: "自媒體創作者",
    avatar: "CY",
    content:
      "Midjourney 課程超級實用！現在我可以為自己的頻道製作獨特的封面圖，風格統一又吸睛。再也不用到處找素材或花錢請設計師了。",
    rating: 5,
    bgColor: "bg-accent/5",
  },
  {
    name: "王美玲",
    role: "人資主管",
    avatar: "WM",
    content:
      "AI 自動化的內容太實用了！現在招募流程、員工問答都可以半自動處理，團隊可以專注在更有價值的工作上。超級推薦！",
    rating: 5,
    bgColor: "bg-chart-5/5",
  },
  {
    name: "張小芳",
    role: "研究生",
    avatar: "ZX",
    content:
      "Prompt Engineering 的系統化教學讓我受益良多。論文寫作和文獻整理效率大幅提升，指導教授都問我怎麼進步這麼快！",
    rating: 5,
    bgColor: "bg-chart-4/5",
  },
  {
    name: "李佳穎",
    role: "室內設計師",
    avatar: "LJ",
    content:
      "AI 輔助設計的技巧讓我的提案流程更加順暢。客戶說我的設計越來越有創意，其實是 AI 幫了很大的忙。課程社群的氛圍也很棒！",
    rating: 5,
    bgColor: "bg-primary/5",
  },
  {
    name: "黃雅琳",
    role: "創業者",
    avatar: "HY",
    content:
      "原本以為 AI 很難學，沒想到課程設計得這麼親切易懂。現在我一個人就能處理很多原本需要外包的工作，創業成本降低好多！",
    rating: 5,
    bgColor: "bg-accent/5",
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block text-primary text-sm font-semibold tracking-wider uppercase mb-4 px-4 py-1.5 rounded-full bg-primary/10">
            學員心得
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            來聽聽學姊們怎麼說
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            各行各業的學員都在這裡找到了 AI 賦能的方法
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className={`p-6 rounded-2xl border border-border ${testimonial.bgColor} relative`}
            >
              {/* Quote Icon */}
              <Quote className="absolute top-6 right-6 w-8 h-8 text-primary/10" />

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, j) => (
                  <Star
                    key={j}
                    className="w-4 h-4 fill-accent text-accent"
                  />
                ))}
              </div>

              {/* Content */}
              <p className="text-muted-foreground leading-relaxed mb-6">
                &ldquo;{testimonial.content}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-medium text-sm">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-medium text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
