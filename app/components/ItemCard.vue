<script setup>
import { ref } from 'vue'

const props = defineProps({
    item: {
        type: Object,
        required: true
    }
})

const emit = defineEmits(['borrow-request'])

const showBorrowModal = ref(false)

const handleBorrowClick = () => {
    if (props.item.status === 'available') {
        showBorrowModal.value = true
    }
}

const handleBorrowSubmit = (borrowData) => {
    emit('borrow-request', borrowData)
    showBorrowModal.value = false
}

const getStatusColor = (status) => {
    switch (status) {
        case 'available':
            return { bg: 'bg-green-500', text: 'text-green-600', label: 'พร้อมให้ยืม' }
        case 'borrowed':
            return { bg: 'bg-red-500', text: 'text-red-500', label: 'กำลังถูกยืม' }
        default:
            return { bg: 'bg-gray-500', text: 'text-gray-500', label: 'ไม่ว่าง' }
    }
}

const statusColor = computed(() => getStatusColor(props.item.status))
</script>

<template>
    <div
        class="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col h-full">
        <!-- รูปภาพ -->
        <div class="h-48 overflow-hidden bg-gray-100">
            <img :src="item.image_url || item.image" :alt="item.title" class="w-full h-full object-cover" />
        </div>

        <div class="p-5 flex flex-col flex-grow">
            <!-- หมวดหมู่ -->
            <span
                class="inline-block bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded-full font-medium mb-2 w-fit">
                {{ item.categories?.name || 'ไม่ระบุ' }}
            </span>

            <!-- ชื่อสิ่งของ -->
            <h3 class="text-lg font-bold text-gray-800 mb-3">{{ item.title }}</h3>

            <!-- รายละเอียด -->
            <p v-if="item.description" class="text-sm text-gray-600 mb-3 line-clamp-2">{{ item.description }}</p>

            <!-- ข้อมูลเพิ่มเติม -->
            <div class="flex items-center gap-4 mb-3 text-xs text-gray-500">
                <span v-if="item.brand" class="flex items-center gap-1">
                    <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 016 0zm0-2a6 6 0 100-12 6 6 0 0112 0z" clip-rule="evenodd"/>
                    </svg>
                    {{ item.brand }}
                </span>
                <span v-if="item.location" class="flex items-center gap-1">
                    <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 0L10 11.9l4.95-4.95a7 7 0 10-9.9 0zM10 11V2a1 1 0 00-1 1H8a1 1 0 00-1 1v9H5a1 1 0 00-1 1v1a1 1 0 001 1h10a1 1 0 001-1v-1z" clip-rule="evenodd"/>
                    </svg>
                    {{ item.location }}
                </span>
                <span v-if="item.condition" class="flex items-center gap-1">
                    <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745.265 3.066 3.066 0 003.976 3.415l3.556 3.556a3.066 3.066 0 003.976 3.415l-3.556-3.556a3.066 3.066 0 00-3.976-3.415A3.066 3.066 0 006.267 3.455zM3.455 6.267a3.066 3.066 0 00-.265 1.745l3.556 3.556a3.066 3.066 0 003.415 3.976l-3.556-3.556a3.066 3.066 0 00-3.415-3.976 3.066 3.066 0 00-1.745-.265l-3.556-3.556z" clip-rule="evenodd"/>
                    </svg>
                    {{ item.condition }}
                </span>
            </div>

            <!-- ราคาและเจ้าของ -->
            <div class="flex items-center justify-between mb-3">
                <div class="flex items-center gap-2">
                    <span class="text-lg font-bold text-blue-600">฿{{ item.daily_rate }}/วัน</span>
                    <span class="text-xs text-gray-500 line-through">฿{{ item.weekly_rate }}/สัปดาห์</span>
                </div>
                <div class="text-xs text-gray-500">
                    มัดจำนวน: ฿{{ item.deposit }}
                </div>
            </div>

            <!-- เจ้าของและ Rating -->
            <div class="flex items-center justify-between mb-3">
                <div class="text-xs text-gray-600">
                    เจ้าของ: {{ item.owner }}
                </div>
                <div v-if="item.rating" class="flex items-center gap-1">
                    <div class="flex text-yellow-400">
                        <svg v-for="i in 5" :key="i" class="w-3 h-3" :class="i <= Math.floor(item.rating) ? 'text-yellow-400' : 'text-gray-300'" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 01.95.69 1l1.07-3.292a1 1 0 01.95-.69h1.902c.3 0 .603.07.603.07l1.07 3.292a1 1 0 01-.95.69l-1.07-3.292a1 1 0 01-.95-.69H9.047c-.3 0-.603-.07-.603-.07l-1.07-3.292a1 1 0 01-.95-.69l1.07 3.292a1 1 0 01.95.69l1.07 3.292a1 1 0 00.95-.69h-1.902z"/>
                        </svg>
                    </div>
                    <span class="text-xs text-gray-500">({{ item.reviews }})</span>
                </div>
            </div>

            <!-- สถานะ -->
            <div class="flex items-center gap-2 mb-4 mt-auto">
                <span class="w-2.5 h-2.5 rounded-full" :class="statusColor.bg"></span>
                <span class="text-sm" :class="statusColor.text">{{ statusColor.label }}</span>
            </div>

            <!-- ปุ่มดำเนินการ -->
            <button @click="handleBorrowClick" :disabled="item.status !== 'available'"
                class="w-full py-2.5 rounded-lg font-medium transition-colors flex justify-center items-center gap-2"
                :class="item.status === 'available' ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-gray-300 text-gray-500 cursor-not-allowed'">
                <svg v-if="item.status === 'available'" class="w-4 h-4" fill="none" stroke="currentColor"
                    viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"></path>
                </svg>
                {{ item.status === 'available' ? 'ขอยืมสิ่งของ' : statusColor.label }}
            </button>
        </div>
    </div>

    <!-- Borrow Modal -->
    <BorrowModal 
        :item="item" 
        :show="showBorrowModal" 
        @close="showBorrowModal = false"
        @submit="handleBorrowSubmit"
    />
</template>
