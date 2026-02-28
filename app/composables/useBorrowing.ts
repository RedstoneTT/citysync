import type { Database } from '~/types/database.types'

type BorrowRequest = Database['public']['Tables']['borrow_requests']['Row'] & {
  items?: Database['public']['Tables']['items']['Row'] | null
  borrowers?: Database['public']['Tables']['users']['Row'] | null
}

export function useBorrowing() {
  const supabase = useSupabaseClient<Database>()
  const { user } = useAuth()

  async function createBorrowRequest(item_id: string, start_date: string, end_date: string) {
    if (!user.value) throw new Error('Not authenticated')

    const { data, error } = await supabase
      .from('borrow_requests')
      .insert({
        item_id,
        borrower_id: user.value.id,
        start_date,
        end_date,
        status: 'pending'
      })
      .select()
      .single()

    if (error) throw error
    return data as BorrowRequest
  }

  async function getMyBorrowRequests() {
    if (!user.value) throw new Error('Not authenticated')

    const { data, error } = await supabase
      .from('borrow_requests')
      .select(`
        *,
        items (*),
        borrowers (name, email)
      `)
      .eq('borrower_id', user.value.id)
      .order('created_at', { ascending: false })

    if (error) throw error
    return data as BorrowRequest[]
  }

  async function getItemBorrowRequests(item_id: string) {
    const { data, error } = await supabase
      .from('borrow_requests')
      .select(`
        *,
        borrowers (name, email)
      `)
      .eq('item_id', item_id)
      .order('created_at', { ascending: false })

    if (error) throw error
    return data as BorrowRequest[]
  }

  async function updateBorrowRequest(id: string, updates: Database['public']['Tables']['borrow_requests']['Update']) {
    if (!user.value) throw new Error('Not authenticated')

    const { data, error } = await supabase
      .from('borrow_requests')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return data as BorrowRequest
  }

  async function approveBorrowRequest(id: string) {
    const { data, error } = await supabase.rpc('approve_borrow_request', { request_id: id })
    
    if (error) throw error
    return data
  }

  async function rejectBorrowRequest(id: string) {
    return await updateBorrowRequest(id, { status: 'rejected' })
  }

  async function cancelBorrowRequest(id: string) {
    return await updateBorrowRequest(id, { status: 'cancelled' })
  }

  async function completeBorrowRequest(id: string) {
    const { data, error } = await supabase.rpc('complete_borrow_request', { request_id: id })
    
    if (error) throw error
    return data
  }

  return {
    createBorrowRequest,
    getMyBorrowRequests,
    getItemBorrowRequests,
    updateBorrowRequest,
    approveBorrowRequest,
    rejectBorrowRequest,
    cancelBorrowRequest,
    completeBorrowRequest
  }
}
