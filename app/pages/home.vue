<script setup lang="ts">
import { computed, ref, onMounted, watch } from 'vue'

const showAddModal = ref(false)
const showBorrowModal = ref(false)
const searchQuery = ref('')
const selectedCategory = ref('')
const items = ref<any[]>([])
const categories = ref<any[]>([])
const selectedItem = ref<any>(null)

const { getItems, getCategories: fetchCategories } = useItems()
const { createBorrowRequest } = useBorrowing()
const { isLoggedIn } = useAuth()

interface BorrowRequestData {
  itemId: string
  start_date: string
  end_date: string
}

// Load data on mount
onMounted(async () => {
  await loadItems()
  categories.value = await fetchCategories()
})

async function loadItems() {
  try {
    const filters: any = {}
    if (searchQuery.value) filters.search = searchQuery.value
    if (selectedCategory.value) filters.category_id = selectedCategory.value
    
    items.value = await getItems(filters)
  } catch (error) {
    console.error('Error loading items:', error)
  }
}

// Watch for filter changes
watch([searchQuery, selectedCategory], loadItems)

const onAddClick = async () => {
    if (!isLoggedIn.value) {
        await navigateTo('/login')
        return
    }
    showAddModal.value = true
}

const onItemAdded = async () => {
    showAddModal.value = false
    await loadItems()
}

const handleBorrowRequest = async (borrowData: BorrowRequestData) => {
    if (!isLoggedIn.value) {
        await navigateTo('/login')
        return
    }

    try {
        await createBorrowRequest(borrowData.itemId, borrowData.start_date, borrowData.end_date)
        alert('ส่งคำขอยืมสำเร็จแล้ว')
        await loadItems()
    } catch (error) {
        console.error('Error creating borrow request:', error)
        alert('เกิดข้อผิดพลาดในการส่งคำขอ')
    }
}

// Stats
const stats = computed(() => ({
    total: items.value.length,
    available: items.value.filter(item => item.status === 'available').length,
    borrowed: items.value.filter(item => item.status === 'borrowed').length
}))
</script>

<template>
    <div class="pb-12">
        <!-- Hero Section & Stats -->
        <section class="bg-emerald-50/50 py-16 text-center px-4">
            <h1 class="text-3xl md:text-4xl font-bold text-slate-800 mb-4">แบ่งปันสิ่งของ ลดพื้นที่จัดเก็บในเมือง</h1>
            <p class="text-slate-500 mb-10 max-w-2xl mx-auto">สร้างสังคมแห่งการแบ่งปัน
                ยืมสิ่งของที่คุณไม่ได้ใช้บ่อยจากเพื่อนบ้านรอบตัว ประหยัดเงิน และลดความแออัดในที่พักอาศัย</p>

            <div class="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
                <div class="bg-white rounded-xl shadow-sm p-6 w-40 border border-gray-100">
                    <div class="text-3xl font-bold text-[#5c68ff] mb-1">{{ stats.total }}</div>
                    <div class="text-sm text-gray-500">สิ่งของทั้งหมด</div>
                </div>
                <div class="bg-white rounded-xl shadow-sm p-6 w-40 border border-gray-100">
                    <div class="text-3xl font-bold text-[#5c68ff] mb-1">{{ stats.available }}</div>
                    <div class="text-sm text-gray-500">พร้อมให้ยืม</div>
                </div>
                <div class="bg-white rounded-xl shadow-sm p-6 w-40 border border-gray-100">
                    <div class="text-3xl font-bold text-[#5c68ff] mb-1">{{ stats.borrowed }}</div>
                    <div class="text-sm text-gray-500">กำลังถูกยืม</div>
                </div>
            </div>
        </section>

        <!-- Search & Filter Bar -->
        <section class="max-w-6xl mx-auto px-4 mt-8">
            <div
                class="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <div class="w-full md:w-1/2 relative">
                    <input v-model="searchQuery" type="text" placeholder="ค้นหาสิ่งของ เช่น สว่าน, เต็นท์..."
                        class="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5c68ff]">
                    <svg class="w-5 h-5 text-gray-400 absolute left-3 top-2.5" fill="none" stroke="currentColor"
                        viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                    </svg>
                </div>

                <div class="flex gap-4 w-full md:w-auto">
                    <select v-model="selectedCategory"
                        class="border border-gray-200 rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-[#5c68ff] w-full md:w-auto">
                        <option value="">ทุกหมวดหมู่</option>
                        <option v-for="category in categories" :key="category.id" :value="category.id">
                            {{ category.name }}
                        </option>
                    </select>
                    <button @click="onAddClick"
                        class="bg-[#5c68ff] hover:bg-[#4a55e0] text-white px-4 py-2 rounded-lg flex items-center gap-2 whitespace-nowrap transition-colors">
                        <span>+ เพิ่มสิ่งของ</span>
                    </button>
                </div>
            </div>
        </section>

        <!-- Item Grid -->
        <section class="max-w-6xl mx-auto px-4 mt-8">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <ItemCard v-for="item in items" :key="item.id" :item="item" @borrow-request="handleBorrowRequest" />
            </div>
        </section>

        <!-- Modal เพิ่มสิ่งของ -->
        <AddItemModal v-if="showAddModal" @close="showAddModal = false" @item-added="onItemAdded" />
        
        <!-- Modal ขอยืมสิ่งของ -->
        <BorrowRequestModal 
            v-if="showBorrowModal" 
            :show="showBorrowModal" 
            :item-title="selectedItem?.title || ''"
            @close="showBorrowModal = false" 
            @submit="handleBorrowRequest" 
        />
    </div>
</template>
