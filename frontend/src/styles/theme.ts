import type { ThemeConfig } from 'antd'

export const appTheme = {
  colors: {
    primary: '#4f46e5',
    primaryHover: '#4338ca',
    background: '#f8fafc',
    surface: '#ffffff',
    border: '#e2e8f0',
    text: '#0f172a',
    textSecondary: '#475569',
    success: '#16a34a',
    error: '#dc2626',
  },
  radii: {
    sm: '6px',
    md: '8px',
    lg: '12px',
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
  },
  fontFamily:
    "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
} as const

export type AppTheme = typeof appTheme

export const antdTheme: ThemeConfig = {
  token: {
    colorPrimary: appTheme.colors.primary,
    colorBgLayout: appTheme.colors.background,
    colorBgContainer: appTheme.colors.surface,
    colorBorder: appTheme.colors.border,
    colorText: appTheme.colors.text,
    colorTextSecondary: appTheme.colors.textSecondary,
    colorSuccess: appTheme.colors.success,
    colorError: appTheme.colors.error,
    borderRadius: 8,
    fontFamily: appTheme.fontFamily,
  },
}
