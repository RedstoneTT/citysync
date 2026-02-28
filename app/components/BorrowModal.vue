<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  item: {
    type: Object,
    required: true
  },
  show: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close', 'submit'])

const { user } = useAuth()

// Form data
const formData = ref({
  start_date: '',
  end_date: '',
  notes: ''
})

// Auto-fill user data from login
const userName = computed(() => user.value?.name || '')
const userEmail = computed(() => user.value?.email || '')

// Initialize form with current date
onMounted(() => {
  const today = new Date()
  const tomorrow = new Date(today)
  tomorrow.setDate(tomorrow.getDate() + 1)
  
  formData.value.start_date = today.toISOString().split('T')[0]
  formData.value.end_date = tomorrow.toISOString().split('T')[0]
})

const handleSubmit = () => {
  const submitData = {
    ...formData.value,
    item_id: props.item.id,
    borrower_name: userName.value,
    borrower_email: userEmail.value
  }
  
  emit('submit', submitData)
  emit('close')
}

const handleClose = () => {
  emit('close')
}

// Close on escape key
const handleKeydown = (event) => {
  if (event.key === 'Escape') {
    handleClose()
  }
}

// Watch for show prop to add/remove event listener
watch(() => props.show, (newValue) => {
  if (newValue) {
    document.addEventListener('keydown', handleKeydown)
  } else {
    document.removeEventListener('keydown', handleKeydown)
  }
})

// Clean up on unmount
onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div v-if="show" class="fixed inset-0 z-50 overflow-y-auto">
        <div class="flex min-h-screen items-center justify-center p-4">
          <!-- Backdrop -->
          <div 
            class="fixed inset-0 bg-black/50 backdrop-blur-sm"
            @click="handleClose"
          />

          <!-- Modal -->
          <Transition
            enter-active-class="transition duration-300 ease-out"
            enter-from-class="scale-95 opacity-0"
            enter-to-class="scale-100 opacity-100"
            leave-active-class="transition duration-200 ease-in"
            leave-from-class="scale-100 opacity-100"
            leave-to-class="scale-95 opacity-0"
          >
            <div 
              v-if="show"
              class="relative mx-auto max-w-md w-full bg-white rounded-2xl shadow-2xl"
            >
              <!-- Header -->
              <div class="border-b border-gray-200 p-6">
                <div class="flex items-center justify-between">
                  <h3 class="text-xl font-bold text-gray-900">คำขอการยืมสิ่งของ</h3>
                  <button
                    @click="handleClose"
                    class="rounded-lg p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
                  >
                    <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              <!-- Item Info -->
              <div class="p-6 border-b border-gray-100 bg-blue-50">
                <div class="flex items-center gap-4">
                  <div class="h-16 w-16 rounded-lg bg-gray-200 overflow-hidden flex-shrink-0">
                    <img 
                      :src="item.image_url || item.image" 
                      :alt="item.title" 
                      class="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 class="font-semibold text-gray-900">{{ item.title }}</h4>
                    <p class="text-sm text-gray-600">{{ item.categories?.name || 'ไม่ระบุหมวดหมู่' }}</p>
                  </div>
                </div>
              </div>

              <!-- Form -->
              <form @submit.prevent="handleSubmit" class="p-6 space-y-4">
                <!-- User Info (Auto-filled) -->
                <div class="bg-gray-50 rounded-lg p-4">
                  <h4 class="text-sm font-semibold text-gray-700 mb-3">ข้อมูลผู้ยืม</h4>
                  <div class="space-y-2">
                    <div>
                      <label class="text-xs text-gray-600">ชื่อผู้ยืม</label>
                      <p class="text-sm font-medium text-gray-900">{{ userName }}</p>
                    </div>
                    <div>
                      <label class="text-xs text-gray-600">อีเมล</label>
                      <p class="text-sm font-medium text-gray-900">{{ userEmail }}</p>
                    </div>
                  </div>
                </div>

                <!-- Start Date -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">
                    วันที่เริ่มยืม <span class="text-red-500">*</span>
                  </label>
                  <input
                    v-model="formData.start_date"
                    type="date"
                    :min="new Date().toISOString().split('T')[0]"
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>

                <!-- End Date -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">
                    วันที่คืน <span class="text-red-500">*</span>
                  </label>
                  <input
                    v-model="formData.end_date"
                    type="date"
                    :min="formData.start_date"
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>

                <!-- Notes -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">
                    หมายเหตุ (ถ้ามี)
                  </label>
                  <textarea
                    v-model="formData.notes"
                    rows="3"
                    placeholder="ระบุรายละเอียดเพิ่มเติม..."
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                  />
                </div>

                <!-- Actions -->
                <div class="flex gap-3 pt-4">
                  <button
                    type="button"
                    @click="handleClose"
                    class="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    ยกเลิก
                  </button>
                  <button
                    type="submit"
                    class="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    ส่งคำขอ
                  </button>
                </div>
              </form>
            </div>
          </Transition>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
