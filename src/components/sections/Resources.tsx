import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Github, Package, FileText, ExternalLink } from "lucide-react"

export function Resources() {
const resources = [
    {
        icon: ({ className }: { className?: string }) => (
            <Github 
                className={`${className} cursor-pointer`} 
                onClick={() => handleResourceClick("https://github.com/virtualconnekt/aptick")}
            />
        ),
        title: "GitHub Repository",
        description: "Explore our open-source codebase, contribute to the project, and stay updated with the latest developments.",
        link: "https://github.com/virtualconnekt/aptick",
        linkText: "View on GitHub",
        color: "text-gray-700",
        bgColor: "bg-gray-50",
        hoverColor: "hover:bg-gray-100",
    },
    {
        icon: ({ className }: { className?: string }) => (
            <Package 
                className={`${className} cursor-pointer`} 
                onClick={() => handleResourceClick("https://npmjs.com/package/aptick-sdk")}
            />
        ),
        title: "NPM Package",
        description: "Install and integrate Aptick into your projects with our easy-to-use NPM package and comprehensive documentation.",
        link: "https://npmjs.com/package/aptick-sdk",
        linkText: "View Package",
        color: "text-red-600",
        bgColor: "bg-red-50",
        hoverColor: "hover:bg-red-100",
    },
    {
        icon: ({ className }: { className?: string }) => (
            <FileText 
                className={`${className} cursor-pointer`} 
                onClick={() => handleResourceClick("/aptick-whitepaper.pdf", true)}
            />
        ),
        title: "Whitepaper",
        description: "Dive deep into Aptick's technical architecture, tokenomics, and vision for the future of fair billing.",
        link: "/aptick-whitepaper.pdf",
        linkText: "Download PDF",
        color: "text-blue-600",
        bgColor: "bg-blue-50",
        hoverColor: "hover:bg-blue-100",
        isDownload: true,
    },
]

  const handleResourceClick = (link: string, isDownload?: boolean) => {
    console.log('Resource clicked:', { link, isDownload })
    
    if (isDownload) {
      // Handle PDF download
      try {
        const a = document.createElement('a')
        a.href = link
        a.download = 'aptick-whitepaper.pdf'
        a.target = '_blank'
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        
        // Show success feedback
        console.log('Download initiated for:', link)
      } catch (error) {
        console.error('Download failed:', error)
        // Fallback: open in new tab
        window.open(link, '_blank', 'noopener,noreferrer')
      }
    } else {
      // Handle external links
      try {
        window.open(link, '_blank', 'noopener,noreferrer')
        console.log('External link opened:', link)
      } catch (error) {
        console.error('Failed to open link:', error)
      }
    }
  }

  return (
    <section id="resources" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">
            Developer <span className="text-blue-600">Resources</span>
          </h2>
          <p className="text-lg text-slate-600">
            Everything you need to get started with Aptick development and integration
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {resources.map((resource, index) => (
            <motion.div
              key={resource.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group"
            >
              <Card className={`h-full ${resource.bgColor} border-2 border-transparent hover:border-current transition-all duration-300 group-hover:scale-[1.02] group-hover:shadow-xl overflow-hidden`}>
                <CardHeader className="text-center pb-4">
                  <div className={`w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                    <resource.icon className={`h-8 w-8 ${resource.color}`} />
                  </div>
                  <CardTitle className="text-xl font-semibold text-slate-900">
                    {resource.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0 pb-6 flex flex-col h-full">
                  <CardDescription className="text-slate-600 leading-relaxed text-center flex-grow mb-6 min-h-[4rem]">
                    {resource.description}
                  </CardDescription>
                  
                  <Button
                    onClick={() => handleResourceClick(resource.link, resource.isDownload)}
                    className={`w-full bg-white ${resource.color} border-2 border-current hover:text-white ${resource.hoverColor} font-medium transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer active:scale-95 hover:scale-105 transform`}
                  >
                    <span className="flex items-center justify-center gap-2">
                      {resource.linkText}
                      {resource.isDownload ? (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      ) : (
                        <ExternalLink className="w-4 h-4" />
                      )}
                    </span>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

 
      </div>
    </section>
  )
}