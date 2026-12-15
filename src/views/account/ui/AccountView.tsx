import type { AccountDetailData } from '@/entities/account'
import { AccountDetail } from '@/widgets/account-detail'

export function AccountView({ data }: { data: AccountDetailData }) {
  return <AccountDetail data={data} />
}
