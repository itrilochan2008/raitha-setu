export type Page =
  | 'services'
  | 'category'
  | 'service'
  | 'tracking'
  | 'trade'
  | 'trade-orders'
  | 'operator'
  | 'owner'
  | 'profile'

export type PageParams = {
  categoryId?: string
  serviceId?: string
  orderId?: string
  packageId?: string
}

export type Navigate = (page: Page, params?: PageParams) => void
