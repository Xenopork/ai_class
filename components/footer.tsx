import { Sparkles, Heart } from "lucide-react"

const footerLinks = {
  課程資訊: [
    { label: "課程大綱", href: "#curriculum" },
    { label: "課程特色", href: "#features" },
    { label: "常見問題", href: "#faq" },
  ],
  學習資源: [
    { label: "免費教學", href: "#" },
    { label: "AI 工具庫", href: "#" },
    { label: "學員作品", href: "#" },
  ],
  關於我們: [
    { label: "講師團隊", href: "#" },
    { label: "企業培訓", href: "#" },
    { label: "聯繫我們", href: "#contact" },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-card py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-lg text-foreground">AI 學苑</span>
            </a>
            <p className="text-sm text-muted-foreground leading-relaxed">
              讓每個人都能輕鬆學會 AI
              <br />
              開啟屬於你的 AI 魔法之旅
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-medium text-foreground mb-4">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-accent fill-accent" /> in Taiwan
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Facebook
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Instagram
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              YouTube
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Line
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
