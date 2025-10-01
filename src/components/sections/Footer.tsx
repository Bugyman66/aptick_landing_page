import { motion } from "framer-motion"
import { Twitter, Send, ExternalLink, Mail, Check, AlertCircle } from "lucide-react"
import { useState } from "react"

export function Footer() {
  const currentYear = new Date().getFullYear()
  const [email, setEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionState, setSubmissionState] = useState<'idle' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!email || !email.includes('@')) {
      setSubmissionState('error')
      setMessage('Please enter a valid email address')
      return
    }

    setIsSubmitting(true)
    setSubmissionState('idle')
    
    try {
      // API call to newsletter endpoint
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          email,
          timestamp: new Date().toISOString(),
          source: 'aptick-landing'
        }),
      })

      if (response.ok) {
        const data = await response.json()
        setSubmissionState('success')
        setMessage(data.message || 'Thank you! Check your email for confirmation.')
        setEmail('')
        
        // Log success for development
        console.log('✅ Newsletter subscription successful:', email)
      } else {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.message || 'Subscription failed')
      }
    } catch (error) {
      console.error('Newsletter subscription error:', error)
      setSubmissionState('error')
      
      // Show different messages based on error type
      if (error instanceof TypeError && error.message.includes('fetch')) {
        setMessage('Newsletter service unavailable. Please try again later.')
      } else if (error instanceof Error) {
        setMessage(error.message || 'Something went wrong. Please try again.')
      } else {
        setMessage('Something went wrong. Please try again.')
      }
    } finally {
      setIsSubmitting(false)
      
      // Reset message after 5 seconds
      setTimeout(() => {
        setSubmissionState('idle')
        setMessage('')
      }, 5000)
    }
  }

  const socialLinks = [
    {
      name: "Twitter",
      icon: Twitter,
      href: "https://x.com/Ap_tick",
      hoverColor: "hover:text-blue-400",
    },
    {
      name: "Telegram",
      icon: Send,
      href: "https://t.me/virtualconnekt",
      hoverColor: "hover:text-blue-500",
    },
    {
      name: "Aptos",
      icon: ExternalLink,
      href: "https://aptosfoundation.org",
      hoverColor: "hover:text-green-400",
    },
  ]

  const footerLinks = [
    {
      title: "Product",
      links: [
        { name: "Features", href: "#features" },
        { name: "How it Works", href: "#how-it-works" },
        { name: "Pricing", href: "#pricing" },
        { name: "Security", href: "#security" },
      ],
    },
    {
      title: "Resources",
      links: [
        { name: "Documentation", href: "https://github.com/virtualconnekt/aptick" },
        { name: "API Reference", href: "https://github.com/virtualconnekt/aptick" },
        { name: "GitHub", href: "https://github.com/virtualconnekt/aptick" },
        { name: "Whitepaper", href: "/aptick-whitepaper.pdf" },
      ],
    },
    {
      title: "Community",
      links: [
        { name: "X", href: "https://x.com/Ap_tick" },
        { name: "Telegram", href: "https://t.me/virtualconnekt" },
      ],
    },
    {
      title: "Legal",
      links: [
        { name: "Privacy Policy", href: "/privacy" },
        { name: "Terms of Service", href: "/terms" },
        { name: "Cookie Policy", href: "/cookies" },
        { name: "License", href: "/license" },
      ],
    },
  ]

  return (
    <footer className="bg-slate-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 lg:grid-cols-6 gap-8">
            {/* Brand Section */}
            <motion.div
              className="lg:col-span-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="mb-6">
                <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Aptick
                </h3>
                <p className="text-slate-400 mt-2">
                  Fair Billing on Chain
                </p>
              </div>
              
              <p className="text-slate-300 leading-relaxed mb-6 max-w-md">
                Revolutionizing digital service billing with blockchain technology. 
                Experience transparency, fairness, and complete control over your payments.
              </p>

              {/* Social Links */}
              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-slate-400 transition-all duration-300 ${social.hoverColor} hover:bg-slate-700 hover:scale-110`}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <social.icon className="h-5 w-5" />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Footer Links */}
            {footerLinks.map((section, index) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <h4 className="text-lg font-semibold text-white mb-4">
                  {section.title}
                </h4>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="text-slate-400 hover:text-white transition-colors duration-300 text-sm"
                        {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Newsletter Section */}
        <motion.div
          id="newsletter"
          className="border-t border-slate-800 py-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between">
            <div className="mb-6 lg:mb-0">
              <h4 className="text-xl font-semibold text-white mb-2 flex items-center gap-2">
                <Mail className="h-5 w-5 text-blue-400" />
                Stay Updated
              </h4>
              <p className="text-slate-400 text-sm leading-relaxed max-w-md">
                Get the latest updates about Aptick, blockchain billing innovations, and exclusive early access opportunities.
              </p>
            </div>
            
            <div className="w-full lg:w-auto">
              <form onSubmit={handleEmailSubmit} className="flex flex-col sm:flex-row gap-3 mb-3">
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full sm:w-80 px-4 py-3 bg-slate-800 text-white rounded-lg border border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 placeholder-slate-500"
                    disabled={isSubmitting}
                    required
                  />
                </div>
                
                <button 
                  type="submit"
                  disabled={isSubmitting || !email}
                  className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2 min-w-[140px]"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      Subscribe
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>

              {/* Status Messages */}
              {message && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex items-center gap-2 text-sm ${
                    submissionState === 'success' 
                      ? 'text-green-400' 
                      : submissionState === 'error' 
                      ? 'text-red-400' 
                      : 'text-slate-400'
                  }`}
                >
                  {submissionState === 'success' && <Check className="h-4 w-4" />}
                  {submissionState === 'error' && <AlertCircle className="h-4 w-4" />}
                  {message}
                </motion.div>
              )}

              {submissionState === 'idle' && (
                <p className="text-xs text-slate-500 mt-2">
                  We respect your privacy. Unsubscribe at any time.
                </p>
              )}
            </div>
          </div>
        </motion.div>

        {/* Bottom Footer */}
        <motion.div
          className="border-t border-slate-800 py-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row items-center justify-between text-sm text-slate-400">
            <p>
              © {currentYear} Aptick. All rights reserved. Built with ❤️ for the Web3 community.
            </p>
            
            <div className="flex items-center space-x-6 mt-4 md:mt-0">
              <span className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>Powered by Aptos</span>
              </span>
              
              <span className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                <span>Blockchain Secured</span>
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}