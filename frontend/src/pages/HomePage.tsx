import { useQuery } from '@tanstack/react-query'
import { Button, Card, Space, Tag, Typography } from 'antd'
import { CheckCircle2, RefreshCw, XCircle } from 'lucide-react'
import styled from 'styled-components'
import { apiClient } from '@/api/client'

interface HealthResponse {
  status: string
}

const PageWrapper = styled.main`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${({ theme }) => theme.spacing.lg};
  background-color: ${({ theme }) => theme.colors.background};
`

const StyledCard = styled(Card)`
  width: 100%;
  max-width: 480px;
  border-color: ${({ theme }) => theme.colors.border};
`

const StatusRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.sm};
  padding: ${({ theme }) => theme.spacing.md};
  border-radius: ${({ theme }) => theme.radii.md};
  background-color: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.border};
`

const TagContent = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
`

async function fetchHealth(): Promise<HealthResponse> {
  const { data } = await apiClient.get<HealthResponse>('/health')
  return data
}

export function HomePage() {
  const { data, isLoading, isError, refetch, isFetching } = useQuery({
    queryKey: ['health'],
    queryFn: fetchHealth,
  })

  return (
    <PageWrapper>
      <StyledCard>
        <Space direction="vertical" size="middle" style={{ width: '100%' }}>
          <div>
            <Typography.Title level={2} style={{ margin: 0 }}>
              Hello Kora
            </Typography.Title>
            <Typography.Text type="secondary">
              Ambiente frontend configurado com React, Vite, TypeScript, Ant Design e Styled Components.
            </Typography.Text>
          </div>

          <StatusRow>
            <Typography.Text strong>API Health</Typography.Text>
            {isLoading ? (
              <Tag color="processing">Verificando...</Tag>
            ) : isError ? (
              <Tag color="error">
                <TagContent>
                  <XCircle size={14} />
                  Indisponível
                </TagContent>
              </Tag>
            ) : (
              <Tag color="success">
                <TagContent>
                  <CheckCircle2 size={14} />
                  {data?.status ?? 'ok'}
                </TagContent>
              </Tag>
            )}
          </StatusRow>

          <Button
            type="primary"
            icon={<RefreshCw size={14} />}
            loading={isFetching}
            onClick={() => refetch()}
            block
          >
            Testar conexão com a API
          </Button>
        </Space>
      </StyledCard>
    </PageWrapper>
  )
}
