import { motion } from "framer-motion"
import { Wallet, Settings, CreditCard, ArrowRight } from "lucide-react"

export function HowItWorks() {
  const steps = [
    {
      icon: Wallet,
      title: "Connect Wallet",
      description: "Connect your Aptos wallet to get started with Aptick's fair billing system",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
    },
    {
      icon: Settings,
      title: "Choose Service",
      description: "Select the digital services you want to use and configure your billing preferences",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200",
    },
    {
      icon: CreditCard,
      title: "Pay Fairly",
      description: "Enjoy transparent, usage-based billing with complete control over your payments",
      color: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
    },
  ]

  return (
    <section id="how-it-works" className="py-24 bg-gradient-to-b from-white via-slate-50/30 to-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-72 h-72 bg-gradient-to-r from-blue-400/10 to-purple-400/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-gradient-to-r from-purple-400/10 to-blue-400/10 rounded-full blur-3xl"></div>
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
              className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-50 to-purple-50 rounded-full mb-6 border border-slate-200"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <span className="text-sm font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">⚙️ How It Works</span>
            </motion.div>
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              How <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Aptick</span> Works
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Get started with fair billing in three simple steps
            </p>
          </div>
        </motion.div>

        <div className="relative">
          {/* Connection lines for desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-slate-200 transform -translate-y-1/2 z-0"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                className="relative"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <div className="text-center group hover:scale-105 transition-transform duration-300">
                  {/* Enhanced step card */}
                  <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-slate-100 hover:shadow-2xl transition-all duration-500 relative overflow-hidden">
                    {/* Background glow */}
                    <div className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 bg-gradient-to-br ${step.color === 'text-blue-600' ? 'from-blue-400 to-cyan-400' : step.color === 'text-purple-600' ? 'from-purple-400 to-violet-400' : 'from-green-400 to-emerald-400'} blur-xl`}></div>
                    
                    {/* Step number and icon */}
                    <div className="relative mx-auto mb-6">
                      <div className={`w-24 h-24 bg-gradient-to-br ${step.color === 'text-blue-600' ? 'from-blue-100 to-blue-200' : step.color === 'text-purple-600' ? 'from-purple-100 to-purple-200' : 'from-green-100 to-green-200'} rounded-2xl flex items-center justify-center mx-auto relative z-20 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        <step.icon className={`h-10 w-10 ${step.color}`} />
                      </div>
                      <div className={`absolute -top-2 -right-2 w-10 h-10 bg-gradient-to-r ${step.color === 'text-blue-600' ? 'from-blue-600 to-blue-700' : step.color === 'text-purple-600' ? 'from-purple-600 to-purple-700' : 'from-green-600 to-green-700'} text-white rounded-full flex items-center justify-center text-sm font-bold z-30 shadow-lg`}>
                        {index + 1}
                      </div>
                    </div>

                    <h3 className="text-2xl font-bold text-slate-900 mb-4">
                      {step.title}
                    </h3>
                    
                    <p className="text-slate-600 leading-relaxed">
                      {step.description}
                    </p>
                    
                    {/* Progress indicator */}
                    <div className={`mt-6 w-full h-1 rounded-full bg-gradient-to-r ${step.color === 'text-blue-600' ? 'from-blue-400 to-cyan-400' : step.color === 'text-purple-600' ? 'from-purple-400 to-violet-400' : 'from-green-400 to-emerald-400'} opacity-60 group-hover:opacity-100 transition-opacity duration-300`}></div>
                  </div>
                </div>

                {/* Arrow for desktop */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-6 transform -translate-y-1/2 z-20">
                    <ArrowRight className="h-6 w-6 text-slate-400" />
                  </div>
                )}

                {/* Arrow for mobile */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center mt-8 mb-4">
                    <div className="w-0.5 h-12 bg-slate-200"></div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center space-x-2 bg-slate-50 px-6 py-3 rounded-full">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-slate-600 font-medium">Ready in under 2 minutes</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}