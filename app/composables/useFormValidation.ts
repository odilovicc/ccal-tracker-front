import type { ValidationRule } from '~/types/form'

export const useFormValidation = () => {
  const validateField = (value: any, rules?: ValidationRule[], formData?: Record<string, any>): string => {
    if (!rules || rules.length === 0) return ''

    for (const rule of rules) {
      const error = validateRule(value, rule, formData)
      if (error) return error
    }

    return ''
  }

  const validateRule = (value: any, rule: ValidationRule, formData?: Record<string, any>): string => {
    switch (rule.type) {
      case 'required':
        if (value === null || value === undefined || value === '' || (typeof value === 'string' && value.trim() === '')) {
          return rule.message
        }
        break

      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (value && !emailRegex.test(value)) {
          return rule.message
        }
        break

      case 'min':
        if (value && Number(value) < rule.value) {
          return rule.message
        }
        break

      case 'max':
        if (value && Number(value) > rule.value) {
          return rule.message
        }
        break

      case 'minLength':
        if (value && value.length < rule.value) {
          return rule.message
        }
        break

      case 'maxLength':
        if (value && value.length > rule.value) {
          return rule.message
        }
        break

      case 'pattern':
        if (value && !new RegExp(rule.value).test(value)) {
          return rule.message
        }
        break

      case 'custom':
        if (rule.validator && !rule.validator(value, formData)) {
          return rule.message
        }
        break
    }

    return ''
  }

  const validateForm = (
    formData: Record<string, any>,
    fields: Array<{ name: string; validation?: ValidationRule[] }>
  ): { isValid: boolean; errors: Record<string, string> } => {
    const errors: Record<string, string> = {}

    for (const field of fields) {
      const error = validateField(formData[field.name], field.validation, formData)
      if (error) {
        errors[field.name] = error
      }
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors
    }
  }

  return {
    validateField,
    validateForm
  }
}
