import type { Database } from '~/types/database.types'

type Item = Database['public']['Tables']['items']['Row'] & {
  categories?: Database['public']['Tables']['categories']['Row'] | null
  users?: Database['public']['Tables']['users']['Row'] | null
}

export function useItems() {
  const supabase = useSupabaseClient<Database>()
  const { user } = useAuth()

  async function getItems(filters?: {
    category_id?: string
    search?: string
    status?: string
  }) {
    let query = supabase
      .from('items')
      .select(`
        *,
        categories (*),
        users (name, email)
      `)
      .eq('status', filters?.status || 'available')

    if (filters?.category_id) {
      query = query.eq('category_id', filters.category_id)
    }

    if (filters?.search) {
      query = query.ilike('title', `%${filters.search}%`)
    }

    const { data, error } = await query.order('created_at', { ascending: false })

    if (error) throw error
    return data as Item[]
  }

  async function getItem(id: string) {
    const { data, error } = await supabase
      .from('items')
      .select(`
        *,
        categories (*),
        users (name, email, phone)
      `)
      .eq('id', id)
      .single()

    if (error) throw error
    return data as Item
  }

  async function getMyItems() {
    if (!user.value) throw new Error('Not authenticated')

    const { data, error } = await supabase
      .from('items')
      .select(`
        *,
        categories (*)
      `)
      .eq('user_id', user.value.id)
      .order('created_at', { ascending: false })

    if (error) throw error
    return data as Item[]
  }

  async function createItem(item: Omit<Database['public']['Tables']['items']['Insert'], 'user_id'>) {
    if (!user.value) throw new Error('Not authenticated')

    const { data, error } = await supabase
      .from('items')
      .insert({
        ...item,
        user_id: user.value.id
      })
      .select()
      .single()

    if (error) throw error
    return data as Item
  }

  async function updateItem(id: string, updates: Database['public']['Tables']['items']['Update']) {
    if (!user.value) throw new Error('Not authenticated')

    const { data, error } = await supabase
      .from('items')
      .update(updates)
      .eq('id', id)
      .eq('user_id', user.value.id) // Ensure user owns the item
      .select()
      .single()

    if (error) throw error
    return data as Item
  }

  async function deleteItem(id: string) {
    if (!user.value) throw new Error('Not authenticated')

    const { error } = await supabase
      .from('items')
      .delete()
      .eq('id', id)
      .eq('user_id', user.value.id) // Ensure user owns the item

    if (error) throw error
  }

  async function getCategories() {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('name')

    if (error) throw error
    return data as Database['public']['Tables']['categories']['Row'][]
  }

  return {
    getItems,
    getItem,
    getMyItems,
    createItem,
    updateItem,
    deleteItem,
    getCategories
  }
}
