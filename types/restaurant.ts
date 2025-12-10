export interface RestaurantType {
  id: number
  created_at: string
  name: string
  image_url: string | null
  menu_id: number | null
  address: string | null
  user_id: string | null
  description: string | null
  phone_number: string
  cover_image_url: string | null
}