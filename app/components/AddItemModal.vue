<script setup>
import { ref, onMounted } from 'vue'

const emit = defineEmits(['close', 'item-added'])

const formData = ref({
  title: '',
  description: '',
  category_id: '',
  condition: 'good',
  location: '',
  image_url: ''
})

const categories = ref([])
const isSubmitting = ref(false)

const { createItem, getCategories } = useItems()

onMounted(async () => {
  categories.value = await getCategories()
})

const handleSubmit = async () => {
  if (!formData.value.title || !formData.value.category_id) {
    alert('กรุณากรอกข้อมูลให้ครบถ้วน')
    return
  }

  isSubmitting.value = true
  try {
    await createItem(formData.value)
    emit('item-added')
    emit('close')
  } catch (error) {
    console.error('Error creating item:', error)
    alert('เกิดข้อผิดพลาดในการเพิ่มสิ่งของ')
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
    <div class="fixed inset-0 bg-black/50 flex items-center justify-center z-[100] px-4">
        <div class="bg-white rounded-2xl p-6 w-full max-w-md relative shadow-xl">
            <!-- Header -->
            <div class="flex justify-between items-center mb-6">
                <h2 class="text-xl font-bold text-gray-800">เพิ่มสิ่งของแบ่งปัน</h2>
                <button @click="emit('close')" class="text-gray-400 hover:text-gray-600">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12">
                        </path>
                    </svg>
                </button>
            </div>

            <!-- Form -->
            <form @submit.prevent="handleSubmit" class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">ชื่อสิ่งของ <span
                            class="text-red-500">*</span></label>
                    <input v-model="formData.title" type="text" placeholder="เช่น เครื่องเจียรไฟฟ้า" required
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5c68ff]">
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">หมวดหมู่ <span
                            class="text-red-500">*</span></label>
                    <select v-model="formData.category_id" required
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5c68ff] bg-white">
                        <option value="" disabled selected>เลือกหมวดหมู่...</option>
                        <option v-for="category in categories" :key="category.id" :value="category.id">
                            {{ category.name }}
                        </option>
                    </select>
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">คำอธิบาย</label>
                    <textarea v-model="formData.description" placeholder="รายละเอียดเกี่ยวกับสิ่งของ..."
                        rows="3"
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5c68ff]"></textarea>
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">สภาพสินค้า</label>
                    <select v-model="formData.condition"
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5c68ff] bg-white">
                        <option value="excellent">ดีเยี่ยม</option>
                        <option value="good">ดี</option>
                        <option value="fair">ปานกลาง</option>
                        <option value="poor">ค่อนข้างแย่</option>
                    </select>
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">สถานที่รับ-ส่ง</label>
                    <input v-model="formData.location" type="text" placeholder="เช่น กรุงเทพมหานคร"
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5c68ff]">
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">รูปภาพสิ่งของ <span
                            class="text-gray-400 text-xs">(ลิงก์รูปภาพ)</span></label>
                    <input v-model="formData.image_url" type="url" placeholder="https://..."
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5c68ff]">
                </div>

                <div class="flex justify-end gap-3 mt-8">
                    <button type="button" @click="emit('close')"
                        class="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-medium">ยกเลิก</button>
                    <button type="submit" :disabled="isSubmitting"
                        class="px-6 py-2 bg-[#5c68ff] text-white rounded-lg hover:bg-[#4a55e0] disabled:opacity-60 font-medium">
                        {{ isSubmitting ? 'กำลังเพิ่ม...' : 'เพิ่มสิ่งของ' }}
                    </button>
                </div>
            </form>
        </div>
    </div>
</template>