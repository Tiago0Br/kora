import { QueryClientProvider } from '@tanstack/react-query'
import { App as AntdApp, ConfigProvider } from 'antd'
import { BrowserRouter, Route, Routes } from 'react-router'
import { ThemeProvider } from 'styled-components'
import { queryClient } from '@/lib/queryClient'
import { HomePage } from '@/pages/HomePage'
import { GlobalStyle } from '@/styles/GlobalStyle'
import { antdTheme, appTheme } from '@/styles/theme'

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ConfigProvider theme={antdTheme}>
        <AntdApp>
          <ThemeProvider theme={appTheme}>
            <GlobalStyle />
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<HomePage />} />
              </Routes>
            </BrowserRouter>
          </ThemeProvider>
        </AntdApp>
      </ConfigProvider>
    </QueryClientProvider>
  )
}

export default App
