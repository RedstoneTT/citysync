<script setup lang="ts">
import { computed, ref, onMounted } from 'vue'
import { useHead } from '#imports'

// ใช้ useAuth เพื่อให้แน่ใจว่า auth state ถูกโหลด
const { user, isLoggedIn, refresh } = useAuth()

// ตั้งค่า Title ของหน้า
useHead({ title: 'รายการสิ่งของทั้งหมด - CitySync' })

// ทำการ refresh auth state เมื่อเข้าหน้า items
onMounted(async () => {
  await refresh().catch(() => {})
})

// ตัวแปรสำหรับตัวกรอง
const activeCategory = ref('ทั้งหมด')
const activeBrand = ref('ทั้งหมด')
const activeType = ref('ทั้งหมด')
const activeCondition = ref('ทั้งหมด')
const searchQuery = ref('')

const categories = ['ทั้งหมด', 'เครื่องมือช่าง', 'อุปกรณ์แคมป์ปิ้ง', 'เครื่องใช้ไฟฟ้า', 'หนังสือ', 'กล้องถ่ายรูป', 'อุปกรณ์เสริม']
const brands = ['ทั้งหมด', 'Bosch', 'Coleman', 'Dyson', 'Sony', 'Rode', 'Canon', 'Nikon', 'Fujifilm']
const types = ['ทั้งหมด', 'อุปกรณ์ไฟฟ้า', 'อุปกรณ์แคมป์ปิ้ง', 'เครื่องใช้ไฟฟ้า', 'หนังสือ', 'กล้อง Mirrorless', 'กล้อง DSLR', 'ไมโครโฟน']
const conditions = ['ทั้งหมด', 'ดีเยี่ยม', 'ดี', 'ดีมาก']

// กรองข้อมูล
const filteredItems = computed(() => {
  let filtered = items.value
  
  // กรองตามหมวดหมู่
  if (activeCategory.value !== 'ทั้งหมด') {
    filtered = filtered.filter(item => item.categories.name === activeCategory.value)
  }
  
  // กรองตามแบรนด์
  if (activeBrand.value !== 'ทั้งหมด') {
    filtered = filtered.filter(item => item.brand === activeBrand.value)
  }
  
  // กรองตามประเภท
  if (activeType.value !== 'ทั้งหมด') {
    filtered = filtered.filter(item => item.type === activeType.value)
  }
  
  // กรองตามสภาพ
  if (activeCondition.value !== 'ทั้งหมด') {
    filtered = filtered.filter(item => item.condition === activeCondition.value)
  }
  
  // กรองตามคำค้นหา
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(item => 
      item.title.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.brand.toLowerCase().includes(query) ||
      item.owner.toLowerCase().includes(query)
    )
  }
  
  return filtered
})

// ดึงข้อมูลจาก API
const { data } = await useAsyncData('items', () => $fetch<{ items: any[] }>('/api/items'))
const items = computed(() => data.value?.items ?? [])
</script>

<template>
    <div class="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
        <!-- Header Section -->
        <div class="bg-white border-b border-gray-100">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                        <h1 class="text-3xl font-bold bg-gradient-to-r from-gray-900 to-blue-800 bg-clip-text text-transparent">
                            สิ่งของแบ่งปันทั้งหมด
                        </h1>
                        <p class="text-gray-600 mt-2">ค้นหาและยืมสิ่งของที่คุณต้องการจากเพื่อนบ้านในเมือง</p>
                    </div>

                    <div class="w-full md:w-96 relative">
                        <input 
                            v-model="searchQuery" 
                            type="text" 
                            placeholder="ค้นหาด้วยชื่อสิ่งของ, แบรนด์, หรือเจ้าของ..."
                            class="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white shadow-sm">
                        <svg class="w-5 h-5 text-gray-400 absolute left-4 top-3.5" fill="none" stroke="currentColor"
                            viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                        </svg>
                    </div>
                </div>
            </div>
        </div>

        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div class="flex flex-col lg:flex-row gap-8">
                <!-- Sidebar Filters -->
                <aside class="w-full lg:w-80 flex-shrink-0">
                    <div class="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sticky top-24 space-y-8">
                        
                        <!-- หมวดหมู่ -->
                        <div>
                            <h3 class="font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <svg class="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
                                </svg>
                                หมวดหมู่
                            </h3>
                            <div class="grid grid-cols-2 gap-2">
                                <button 
                                    v-for="cat in categories" 
                                    :key="cat" 
                                    @click="activeCategory = cat"
                                    class="px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 border"
                                    :class="activeCategory === cat 
                                        ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white border-blue-500 shadow-md' 
                                        : 'bg-white text-gray-600 border-gray-200 hover:border-blue-300 hover:bg-blue-50'">
                                    {{ cat }}
                                </button>
                            </div>
                        </div>

                        <!-- แบรนด์ -->
                        <div>
                            <h3 class="font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <svg class="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                                </svg>
                                แบรนด์
                            </h3>
                            <div class="grid grid-cols-2 gap-2">
                                <button 
                                    v-for="brand in brands" 
                                    :key="brand" 
                                    @click="activeBrand = brand"
                                    class="px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 border"
                                    :class="activeBrand === brand 
                                        ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white border-blue-500 shadow-md' 
                                        : 'bg-white text-gray-600 border-gray-200 hover:border-blue-300 hover:bg-blue-50'">
                                    {{ brand }}
                                </button>
                            </div>
                        </div>

                        <!-- ประเภท -->
                        <div>
                            <h3 class="font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <svg class="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path>
                                </svg>
                                ประเภท
                            </h3>
                            <div class="grid grid-cols-2 gap-2">
                                <button 
                                    v-for="type in types" 
                                    :key="type" 
                                    @click="activeType = type"
                                    class="px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 border"
                                    :class="activeType === type 
                                        ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white border-blue-500 shadow-md' 
                                        : 'bg-white text-gray-600 border-gray-200 hover:border-blue-300 hover:bg-blue-50'">
                                    {{ type }}
                                </button>
                            </div>
                        </div>

                        <!-- สภาพ -->
                        <div>
                            <h3 class="font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <svg class="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                </svg>
                                สภาพ
                            </h3>
                            <div class="grid grid-cols-2 gap-2">
                                <button 
                                    v-for="condition in conditions" 
                                    :key="condition" 
                                    @click="activeCondition = condition"
                                    class="px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 border"
                                    :class="activeCondition === condition 
                                        ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white border-blue-500 shadow-md' 
                                        : 'bg-white text-gray-600 border-gray-200 hover:border-blue-300 hover:bg-blue-50'">
                                    {{ condition }}
                                </button>
                            </div>
                        </div>

                        <!-- สถานะ -->
                        <div>
                            <h3 class="font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <svg class="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                                </svg>
                                สถานะ
                            </h3>
                            <div class="space-y-3">
                                <label class="flex items-center gap-3 cursor-pointer p-3 rounded-lg hover:bg-gray-50 transition-colors">
                                    <input type="checkbox" class="w-4 h-4 rounded text-blue-500 focus:ring-blue-500 border-gray-300" checked>
                                    <span class="text-sm text-gray-600">พร้อมให้ยืม (Available)</span>
                                </label>
                                <label class="flex items-center gap-3 cursor-pointer p-3 rounded-lg hover:bg-gray-50 transition-colors">
                                    <input type="checkbox" class="w-4 h-4 rounded text-blue-500 focus:ring-blue-500 border-gray-300" checked>
                                    <span class="text-sm text-gray-600">กำลังถูกยืม (Borrowed)</span>
                                </label>
                            </div>
                        </div>

                    </div>
                </aside>

                <!-- Main Content -->
                <div class="flex-grow">
                    <!-- Results Count -->
                    <div class="mb-6 flex items-center justify-between">
                        <div class="text-gray-600">
                            พบ <span class="font-semibold text-gray-900">{{ filteredItems.length }}</span> รายการ
                        </div>
                        <div class="flex items-center gap-2">
                            <span class="text-sm text-gray-500">เรียงตาม:</span>
                            <select class="text-sm border border-gray-200 rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500">
                                <option>ที่เกี่ยวข้องที่สุด</option>
                                <option>ราคา: ต่ำไปสูง</option>
                                <option>ราคา: สูงไปต่ำ</option>
                                <option>คะแนนสูงสุด</option>
                            </select>
                        </div>
                    </div>

                    <!-- Items Grid -->
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <ItemCard v-for="item in filteredItems" :key="item.id" :item="item" />
                    </div>

                    <!-- Empty State -->
                    <div v-if="filteredItems.length === 0" class="text-center py-16">
                        <div class="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg class="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                            </svg>
                        </div>
                        <h3 class="text-lg font-medium text-gray-900 mb-2">ไม่พบรายการที่ค้นหา</h3>
                        <p class="text-gray-500">ลองปรับเปลี่ยนเงื่อนไขการค้นหาและลองใหม่อีกครั้ง</p>
                    </div>

                    <!-- Pagination -->
                    <div v-if="filteredItems.length > 0" class="flex justify-center mt-12">
                        <nav class="flex items-center gap-2">
                            <button
                                class="p-2 border border-gray-200 rounded-lg text-gray-400 hover:bg-gray-50 disabled:opacity-50 cursor-not-allowed"
                                disabled>
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
                                </svg>
                            </button>
                            <button class="px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg font-medium shadow-md">1</button>
                            <button class="px-4 py-2 border border-gray-200 text-gray-600 rounded-lg hover:bg-gray-50 font-medium transition-colors">2</button>
                            <button class="px-4 py-2 border border-gray-200 text-gray-600 rounded-lg hover:bg-gray-50 font-medium transition-colors">3</button>
                            <button class="p-2 border border-gray-200 rounded-lg text-gray-500 hover:bg-gray-50 transition-colors">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                                </svg>
                            </button>
                        </nav>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>