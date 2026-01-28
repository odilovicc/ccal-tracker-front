export type FieldType =
  | 'text'
  | 'email'
  | 'password'
  | 'number'
  | 'tel'
  | 'url'
  | 'select'
  | 'radio'
  | 'checkbox'
  | 'textarea'
  | 'range'
  | 'date'

export interface SelectOption {
  value: string | number
  label: string
}

export interface RadioOption {
  value: string | number
  label: string
  description?: string
  badge?: string
}

export interface ValidationRule {
  type: 'required' | 'email' | 'min' | 'max' | 'minLength' | 'maxLength' | 'pattern' | 'custom'
  value?: any
  message: string
  validator?: (value: any, formData?: Record<string, any>) => boolean
}

export interface FormField {
  name: string
  type: FieldType
  label?: string
  placeholder?: string
  defaultValue?: any

  // Валидация
  validation?: ValidationRule[]

  // Опции для select/radio
  options?: SelectOption[] | RadioOption[]

  // Атрибуты для number/range
  min?: number
  max?: number
  step?: number

  // Layout
  gridCols?: 1 | 2  // Для grid layout

  // Условная видимость
  visible?: (formData: Record<string, any>) => boolean
}

export interface FormConfig {
  fields: FormField[]
  submitLabel?: string
  showCancelButton?: boolean
  cancelLabel?: string
  spacing?: 'compact' | 'normal' | 'relaxed'
}

export interface FormErrors {
  [key: string]: string
}
