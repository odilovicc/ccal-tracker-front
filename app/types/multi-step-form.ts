import type { FormConfig } from './form'

export interface StepConfig extends FormConfig {
  title: string
  description?: string
}

export interface MultiStepFormConfig {
  steps: StepConfig[]
  showProgress?: boolean
  allowBackNavigation?: boolean
}
