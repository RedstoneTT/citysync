export default defineEventHandler(async (event) => {
  const client = serverSupabaseClient(event)
  
  try {
    // Insert categories first
    const { data: categories, error: catError } = await client
      .from('categories')
      .upsert([
        { name: 'Electronics' },
        { name: 'Tools' },
        { name: 'Books' },
        { name: 'Sports Equipment' },
        { name: 'Kitchen Items' },
        { name: 'Furniture' },
        { name: 'Clothing' },
        { name: 'Other' }
      ])
      .select()

    if (catError) throw catError

    return { 
      success: true, 
      message: 'Sample data seeded successfully',
      categories: categories?.length || 0
    }
  } catch (error: any) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to seed data: ' + error.message
    })
  }
})
