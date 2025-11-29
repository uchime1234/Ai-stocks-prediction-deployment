"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "../../components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card"
import { Label } from "../../components/ui/label"
import { RadioGroup, RadioGroupItem } from "../../components/ui/radio-group"
import { Checkbox } from "../../components/ui/checkbox"
import { Progress } from "../../components/ui/progress"
import { ArrowRight, ArrowLeft, Target, TrendingUp, Shield } from "lucide-react"

const investmentGoals = [
  { id: "short-term", label: "Short-term Growth", description: "1-3 years", icon: TrendingUp },
  { id: "long-term", label: "Long-term Wealth", description: "5+ years", icon: Target },
  { id: "retirement", label: "Retirement Planning", description: "10+ years", icon: Shield },
]

const riskLevels = [
  { id: "low", label: "Conservative", description: "Lower risk, steady returns" },
  { id: "medium", label: "Moderate", description: "Balanced risk and growth" },
  { id: "high", label: "Aggressive", description: "Higher risk, higher potential returns" },
]

const industries = [
  { id: "technology", label: "Technology" },
  { id: "healthcare", label: "Healthcare" },
  { id: "finance", label: "Financial Services" },
  { id: "energy", label: "Energy & Utilities" },
  { id: "consumer", label: "Consumer Goods" },
  { id: "real-estate", label: "Real Estate" },
  { id: "manufacturing", label: "Manufacturing" },
  { id: "telecommunications", label: "Telecommunications" },
]

export default function ProfileSetupPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    investmentGoal: "",
    riskAppetite: "",
    preferredIndustries: [] as string[],
  })
  
  const navigate = useNavigate()

  const totalSteps = 3
  const progress = (currentStep / totalSteps) * 100

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    } else {
      handleSubmit()
    }
  }

  const handleSubmit = async () => {
    setIsLoading(true)
    // Simulate profile setup
    setTimeout(() => {
      setIsLoading(false)
       navigate("/dashboard")
    }, 2000)
  }

  const handleIndustryChange = (industryId: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      preferredIndustries: checked
        ? [...prev.preferredIndustries, industryId]
        : prev.preferredIndustries.filter((id) => id !== industryId),
    }))
  }

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return formData.investmentGoal !== ""
      case 2:
        return formData.riskAppetite !== ""
      case 3:
        return formData.preferredIndustries.length > 0
      default:
        return false
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-foreground">Complete Your Profile</h1>
        <p className="text-muted-foreground mt-2">Help us personalize your investment experience</p>
      </div>

      <Card className="border-0 shadow-lg">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-2xl">
              {currentStep === 1 && "Investment Goals"}
              {currentStep === 2 && "Risk Appetite"}
              {currentStep === 3 && "Industry Preferences"}
            </CardTitle>
            <span className="text-sm text-muted-foreground">
              Step {currentStep} of {totalSteps}
            </span>
          </div>
          <CardDescription>
            {currentStep === 1 && "What are your primary investment objectives?"}
            {currentStep === 2 && "How comfortable are you with investment risk?"}
            {currentStep === 3 && "Which industries interest you most?"}
          </CardDescription>
          <Progress value={progress} className="mt-4" />
        </CardHeader>
        <CardContent className="space-y-6">
          {currentStep === 1 && (
            <RadioGroup
              value={formData.investmentGoal}
              onValueChange={(value:any) => setFormData((prev) => ({ ...prev, investmentGoal: value }))}
            >
              <div className="grid gap-4">
                {investmentGoals.map((goal) => (
                  <div
                    key={goal.id}
                    className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <RadioGroupItem value={goal.id} id={goal.id} />
                    <div className="flex items-center space-x-3 flex-1">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <goal.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <Label htmlFor={goal.id} className="text-base font-medium cursor-pointer">
                          {goal.label}
                        </Label>
                        <p className="text-sm text-muted-foreground">{goal.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </RadioGroup>
          )}

          {currentStep === 2 && (
            <RadioGroup
              value={formData.riskAppetite}
              onValueChange={(value:any) => setFormData((prev) => ({ ...prev, riskAppetite: value }))}
            >
              <div className="grid gap-4">
                {riskLevels.map((risk) => (
                  <div
                    key={risk.id}
                    className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <RadioGroupItem value={risk.id} id={risk.id} />
                    <div className="flex-1">
                      <Label htmlFor={risk.id} className="text-base font-medium cursor-pointer">
                        {risk.label}
                      </Label>
                      <p className="text-sm text-muted-foreground">{risk.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </RadioGroup>
          )}

          {currentStep === 3 && (
            <div className="grid grid-cols-2 gap-4">
              {industries.map((industry) => (
                <div
                  key={industry.id}
                  className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <Checkbox
                    id={industry.id}
                    checked={formData.preferredIndustries.includes(industry.id)}
                    onCheckedChange={(checked) => handleIndustryChange(industry.id, checked as boolean)}
                  />
                  <Label htmlFor={industry.id} className="text-sm font-medium cursor-pointer">
                    {industry.label}
                  </Label>
                </div>
              ))}
            </div>
          )}

          <div className="flex space-x-3 pt-4">
            {currentStep > 1 && (
              <Button
                type="button"
                variant="outline"
                className="flex-1 h-11 bg-transparent"
                onClick={() => setCurrentStep(currentStep - 1)}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            )}
            <Button className="flex-1 h-11 text-base" disabled={!isStepValid() || isLoading} onClick={handleNext}>
              {isLoading ? (
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  <span>Setting up...</span>
                </div>
              ) : currentStep === totalSteps ? (
                <div className="flex items-center space-x-2">
                  <span>Complete Setup</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <span>Continue</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
