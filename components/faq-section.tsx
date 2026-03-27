"use client"

import { motion } from "framer-motion"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "我完全沒有程式基礎，適合上這門課嗎？",
    answer:
      "絕對適合！這門課就是設計給零基礎的學員。我們從最簡單的概念開始，用生活化的例子說明，搭配大量實作練習，讓你輕鬆上手。很多學員上完課後都說「原來 AI 這麼簡單！」",
  },
  {
    question: "課程結束後還可以看影片嗎？",
    answer:
      "當然可以！所有課程影片都是終身觀看權限。而且 AI 領域發展很快，我們會持續更新內容，新增的教學你也可以免費觀看，不用額外付費喔！",
  },
  {
    question: "如果錯過直播課怎麼辦？",
    answer:
      "不用擔心！所有直播課程都會錄影，24 小時內上傳到學員專區。你可以按照自己的時間觀看，也可以回放複習。直播中的問答也都會完整保留，不會錯過任何精彩內容。",
  },
  {
    question: "一對一諮詢可以問什麼？",
    answer:
      "任何跟學習相關的問題都可以問！不管是技術問題、職涯規劃、專案方向，還是選擇哪個工具比較好，講師都很樂意幫你解答。每次諮詢 30 分鐘，建議事先準備問題清單會更有效率喔！",
  },
  {
    question: "學完可以做什麼？",
    answer:
      "學完後你可以：用 AI 寫文案、做社群貼文、製作精美圖片、剪輯影片、建立自動化流程、甚至開發簡單的 AI 應用。很多學員學完後工作效率提升 2-3 倍，有些人還因此升職加薪呢！",
  },
  {
    question: "不滿意可以退費嗎？",
    answer:
      "可以！我們提供 7 天無條件退費保證。如果開課後 7 天內你覺得不適合，發送郵件給我們就會全額退款，不需要任何理由。我們對課程品質很有信心，希望你可以放心體驗！",
  },
]

export function FAQSection() {
  return (
    <section id="faq" className="py-24 md:py-32">
      <div className="max-w-3xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block text-primary text-sm font-semibold tracking-wider uppercase mb-4 px-4 py-1.5 rounded-full bg-primary/10">
            常見問題
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            還有疑問嗎？
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            以下是大家最常問的問題，如果還有其他疑問歡迎聯繫我們！
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border border-border rounded-2xl px-6 bg-card"
              >
                <AccordionTrigger className="text-left text-foreground hover:no-underline py-5 font-medium">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}
