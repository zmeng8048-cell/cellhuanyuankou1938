import { useState, useEffect } from 'react';
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, BookOpen } from "lucide-react";
import articleData from "@/assets/article_data.json";

// Type definition for article data
type ArticleSection = {
  title: string;
  paragraphs: string[];
};

export default function Home() {
  const [activeSection, setActiveSection] = useState<string>("");
  const sections: ArticleSection[] = articleData as ArticleSection[];

  // 简单的滚动监听
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -60% 0px" } // Adjust trigger zone
    );

    sections.forEach((_, index) => {
      const element = document.getElementById(`section-${index}`);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [sections]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
    }
  };

  const TableOfContents = ({ className, onItemClick }: { className?: string, onItemClick?: () => void }) => (
    <nav className={cn("space-y-1", className)}>
      <div className="px-3 py-2 mb-2">
        <h2 className="text-lg font-bold tracking-tight flex items-center gap-2">
          <BookOpen className="h-5 w-5" />
          目录
        </h2>
      </div>
      <ScrollArea className="h-[calc(100vh-8rem)]">
        <div className="space-y-1 p-2">
          {sections.map((section, index) => {
            // 只显示主要标题，跳过前言如果它是空的或者非正式标题
            if (!section.title || section.title.trim() === "") return null;
            
            const isActive = activeSection === `section-${index}`;
            return (
              <Button
                key={index}
                variant={isActive ? "secondary" : "ghost"}
                className={cn(
                  "w-full justify-start text-left font-normal h-auto py-2 whitespace-normal leading-tight",
                  isActive ? "bg-muted font-medium text-primary border-l-2 border-primary rounded-l-none" : "text-muted-foreground"
                )}
                onClick={() => {
                  scrollToSection(`section-${index}`);
                  onItemClick?.();
                }}
              >
                {section.title}
              </Button>
            );
          })}
        </div>
      </ScrollArea>
    </nav>
  );

  return (
    <div className="min-h-screen bg-background flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-72 border-r border-border bg-sidebar fixed h-screen top-0 left-0 z-30">
        <div className="h-full flex flex-col p-4">
          <div className="mb-6 px-3 pt-2">
             <h1 className="text-xl font-bold text-sidebar-foreground">1938年花园口事件综述</h1>
             <p className="text-xs text-muted-foreground mt-1">历史文档归档</p>
          </div>
          <TableOfContents />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:pl-72 w-full">
        {/* Mobile Header */}
        <header className="lg:hidden sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="flex h-14 items-center px-4 gap-4">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="-ml-2">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] p-0 pt-10">
                <TableOfContents onItemClick={() => {}} />
              </SheetContent>
            </Sheet>
            <span className="font-bold truncate">1938年花园口事件综述</span>
          </div>
        </header>

        <div className="container max-w-3xl mx-auto py-10 px-6 lg:py-16">
          <article className="article-content space-y-16">
            {sections.map((section, index) => (
              <section 
                key={index} 
                id={`section-${index}`} 
                className="scroll-mt-24 animate-in fade-in duration-700 slide-in-from-bottom-4"
              >
                {/* 区分大标题和小节标题的简单逻辑：如果是前两个可能是封面标题 */}
                {index < 2 ? (
                   <h1 className={cn(
                     "mb-8 text-primary", 
                     index === 0 ? "text-4xl lg:text-5xl font-extrabold" : "text-2xl lg:text-3xl text-muted-foreground font-light"
                   )}>
                     {section.title}
                   </h1>
                ) : (
                  <h2 className="text-2xl lg:text-3xl font-bold mb-6 pb-2 border-b border-border text-primary flex items-baseline gap-3">
                    {section.title}
                  </h2>
                )}
                
                <div className="space-y-6 text-lg leading-relaxed text-foreground/90 font-serif">
                  {section.paragraphs.map((para, pIndex) => (
                    <p key={pIndex} className="text-justify">
                      {para}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </article>

          {/* Footer */}
          <footer className="mt-24 pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p>© 历史文档归档项目 | 仅供学习研究使用</p>
          </footer>
        </div>
      </main>
    </div>
  );
}
