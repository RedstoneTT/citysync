<script setup>
import { ref } from 'vue'

const props = defineProps({
    show: {
        type: Boolean,
        default: false
    },
    itemTitle: {
        type: String,
        required: true
    }
})

const emit = defineEmits(['close', 'submit'])

const formData = ref({
    start_date: '',
    end_date: ''
})

const isSubmitting = ref(false)

const handleSubmit = async () => {
    if (!formData.value.start_date || !formData.value.end_date) {
        alert('กรุณาเลือกวันที่ต้องการยืม')
        return
    }

    if (new Date(formData.value.start_date) >= new Date(formData.value.end_date)) {
        alert('วันที่คืนต้องมากกว่าวันที่ยืม')
        return
    }

    isSubmitting.value = true
    try {
        emit('submit', formData.value)
    } catch (error) {
        console.error('Error creating borrow request:', error)
        alert('เกิดข้อผิดพลาดในการส่งคำขอ')
    } finally {
        isSubmitting.value = false
    }
}

// Set minimum date to today
const today = new Date().toISOString().split('T')[0]
</script>

<template>
    <div v-if="show" class="fixed inset-0 bg-black/50 flex items-center justify-center z-[100] px-4">
        <div class="bg-white rounded-2xl p-6 w-full max-w-md relative shadow-xl">
            <!-- Header -->
            <div class="flex justify-between items-center mb-6">
                <h2 class="text-xl font-bold text-gray-800">ขอยืมสิ่งของ</h2>
                <button @click="emit('close')" class="text-gray-400 hover:text-gray-600">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                </button>
            </div>

            <!-- Item Info -->
            <div class="bg-[#5c68ff]/10 rounded-lg p-4 mb-6">
                <h3 class="font-semibold text-[#5c68ff] mb-1">{{ itemTitle }}</h3>
                <p class="text-sm text-gray-600">กรุณาระบุวันที่ต้องการยืมสิ่งของ</p>
            </div>

            <!-- Form -->
            <form @submit.prevent="handleSubmit" class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">วันที่เริ่มยืม <span class="text-red-500">*</span></label>
                    <input 
                        v-model="formData.start_date" 
                        type="date" 
                        :min="today"
                        required
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5c68ff]">
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">วันที่คืน <span class="text-red-500">*</span></label>
                    <input 
                        v-model="formData.end_date" 
                        type="date" 
                        :min="formData.start_date || today"
                        required
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5c68ff]">
                </div>

                <div class="flex justify-end gap-3 mt-8">
                    <button type="button" @click="emit('close')"
                        class="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-medium">ยกเลิก</button>
                    <button type="submit" :disabled="isSubmitting"
                        class="px-6 py-2 bg-[#5c68ff] text-white rounded-lg hover:bg-[#4a55e0] disabled:opacity-60 font-medium">
                        {{ isSubmitting ? 'กำลังส่งคำขอ...' : 'ส่งคำขอ' }}
                    </button>
                </div>
            </form>
        </div>
    </div>
</template>
