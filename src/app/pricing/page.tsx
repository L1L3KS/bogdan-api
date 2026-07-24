"use client"

import { motion } from "framer-motion"
import { Check, X, Zap, Phone, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "For the brave souls who test the waters.",
    icon: Zap,
    highlight: false,
    features: [
      { text: "2 requests per hour", included: true },
      { text: "Random responses", included: true },
      { text: "Basic error messages", included: true },
      { text: "No support", included: true },
      { text: "Premium endpoints", included: false },
      { text: "Priority queue", included: false },
      { text: "+1 respect", included: false },
    ],
  },
  {
    name: "Premium",
    price: "$19.99",
    period: "/month",
    description: "For those who want +1 respect from Bogdan.",
    icon: Sparkles,
    highlight: true,
    features: [
      { text: "10 requests per hour", included: true },
      { text: "Random responses (premium tier)", included: true },
      { text: "Premium error messages", included: true },
      { text: "Email support (Bogdan might reply)", included: true },
      { text: "Premium endpoints", included: true },
      { text: "Priority queue", included: true },
      { text: "+1 respect from Bogdan", included: true },
    ],
  },
  {
    name: "Enterprise",
    price: "???",
    period: "",
    description: "You have to call Bogdan. Seriously.",
    icon: Phone,
    highlight: false,
    features: [
      { text: "Unlimited requests (maybe)", included: true },
      { text: "Custom random responses", included: true },
      { text: "Bogdan learns your name", included: true },
      { text: "Phone support (Bogdan's personal line)", included: true },
      { text: "All endpoints", included: true },
      { text: "Bogdan might remember you", included: true },
      { text: "Unlimited respect", included: true },
    ],
  },
]

export default function PricingPage() {
  return (
    <div className="relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-accent/50 text-sm text-muted-foreground mb-4">
            <Sparkles className="h-3.5 w-3.5 text-purple-400" />
            <span>Pricing</span>
          </div>
          <h1 className="text-4xl font-bold mb-2">Simple, Transparent Pricing</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the plan that matches your level of commitment to unreliable software.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => {
            const Icon = plan.icon
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Card
                  className={`glass p-8 h-full flex flex-col relative ${
                    plan.highlight
                      ? "border-purple-500/40 bg-gradient-to-b from-purple-500/5 to-transparent"
                      : ""
                  }`}
                >
                  {plan.highlight && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge className="bg-gradient-to-r from-purple-600 to-blue-600 text-white border-0 px-4 py-1">
                        Most Popular
                      </Badge>
                    </div>
                  )}

                  <div className="mb-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                          plan.highlight
                            ? "bg-gradient-to-br from-purple-500 to-blue-500"
                            : "bg-accent"
                        }`}
                      >
                        <Icon
                          className={`h-5 w-5 ${
                            plan.highlight ? "text-white" : "text-muted-foreground"
                          }`}
                        />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold">{plan.name}</h3>
                        <div className="flex items-baseline gap-1">
                          <span className="text-3xl font-bold text-foreground">
                            {plan.price}
                          </span>
                          <span className="text-sm text-muted-foreground">{plan.period}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{plan.description}</p>
                  </div>

                  <div className="flex-1 space-y-3 mb-8">
                    {plan.features.map((feature) => (
                      <div key={feature.text} className="flex items-center gap-3 text-sm">
                        {feature.included ? (
                          <Check className="h-4 w-4 text-green-400 shrink-0" />
                        ) : (
                          <X className="h-4 w-4 text-muted-foreground/50 shrink-0" />
                        )}
                        <span
                          className={
                            feature.included ? "text-foreground" : "text-muted-foreground/50"
                          }
                        >
                          {feature.text}
                        </span>
                      </div>
                    ))}
                  </div>

                  <Button
                    className={`w-full rounded-full ${
                      plan.highlight
                        ? "bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white shadow-lg"
                        : "bg-accent/50 hover:bg-accent"
                    }`}
                  >
                    {plan.name === "Enterprise" ? "Call Now" : "Get Started"}
                  </Button>
                </Card>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-16 text-center"
        >
          <p className="text-sm text-muted-foreground">
            All prices are in USD. No refunds. No guarantees. No regrets (probably).
          </p>
        </motion.div>
      </div>
    </div>
  )
}
