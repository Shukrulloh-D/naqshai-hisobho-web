import Link from 'next/link'
import { CenteredMessage, Logo } from '@/shared/ui'

export default function NotFound() {
  return (
    <CenteredMessage>
      <Logo size={72} />
      <p>404 · Саҳифа ёфт нашуд · Страница не найдена</p>
      <Link href="/accounts">Naqshai Hisobho</Link>
    </CenteredMessage>
  )
}
