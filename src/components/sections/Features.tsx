import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, Eye, Lock } from "lucide-react"

export function Features() {
  const features = [
    {
      icon: DollarSign,
      title: "Fair Billing",
      description: "Pay only for what you use with transparent pricing and no hidden fees. Our blockchain-based system ensures every transaction is fair and accountable.",
      color: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
    },
    {
      icon: Eye,
      title: "Transparent Payments",
      description: "Complete visibility into all your transactions with immutable records on the blockchain. Track every payment with full transparency and audit trails.",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
    },
    {
      icon: Lock,
      title: "Fast & Secure",
      description: "Powered by Aptos blockchain technology for lightning-fast transactions with enterprise-grade security. Your funds and data are always protected.",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200",
    },
  ]

  return (
    <section id="features" className="py-24 bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/30 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-purple-400/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="text-center">
            <motion.div
              className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-50 to-purple-50 rounded-full mb-6 border border-blue-100"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <span className="text-sm font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">✨ Key Features</span>
            </motion.div>
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Why Choose <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Aptick</span>?
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Experience the future of digital billing with our innovative blockchain-powered solutions
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group"
            >
              <Card className={`h-full hover:shadow-2xl transition-all duration-500 ${feature.bgColor} border-2 ${feature.borderColor} group-hover:scale-[1.02] relative overflow-hidden backdrop-blur-sm bg-white/60 hover:bg-white/90`}>
                {/* Card glow effect */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 bg-gradient-to-br ${feature.color === 'text-green-600' ? 'from-green-400 to-emerald-400' : feature.color === 'text-blue-600' ? 'from-blue-400 to-cyan-400' : 'from-purple-400 to-violet-400'} blur-xl`}></div>
                
                <CardHeader className="text-center pb-6 relative z-10">
                  <div className={`relative w-20 h-20 bg-gradient-to-br ${feature.color === 'text-green-600' ? 'from-green-100 to-green-200' : feature.color === 'text-blue-600' ? 'from-blue-100 to-blue-200' : 'from-purple-100 to-purple-200'} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-all duration-300 shadow-lg`}>
                    <feature.icon className={`h-10 w-10 ${feature.color}`} />
                    <div className={`absolute inset-0 rounded-2xl ${feature.color === 'text-green-600' ? 'bg-green-500/20' : feature.color === 'text-blue-600' ? 'bg-blue-500/20' : 'bg-purple-500/20'} blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                  </div>
                  <CardTitle className="text-2xl font-bold text-slate-900 mb-2">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0 pb-8 relative z-10">
                  <CardDescription className="text-slate-600 leading-relaxed text-center text-base">
                    {feature.description}
                  </CardDescription>
                  
                  {/* Feature highlight */}
                  <div className={`mt-6 w-full h-1 rounded-full bg-gradient-to-r ${feature.color === 'text-green-600' ? 'from-green-400 to-emerald-400' : feature.color === 'text-blue-600' ? 'from-blue-400 to-cyan-400' : 'from-purple-400 to-violet-400'} opacity-60 group-hover:opacity-100 transition-opacity duration-300`}></div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-slate-500 text-sm">
            Built with cutting-edge blockchain technology • Powered by Aptos • Trusted by developers worldwide
          </p>
        </motion.div>
      </div>
    </section>
  )
}