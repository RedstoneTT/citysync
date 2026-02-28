<script setup>
// สามารถใส่ Logic ของผู้ใช้งาน (เช่น จัดการ state การ Login) ได้ที่นี่
const { user, isLoggedIn, refresh, logout } = useAuth()

// Only refresh on client side, not on server render
onMounted(async () => {
  await refresh().catch(() => {})
  // Debug: ตรวจสอบข้อมูลผู้ใช้
  console.log('Navbar - User data:', user.value)
  console.log('Navbar - Is logged in:', isLoggedIn.value)
})
</script>

<template>
    <header class="bg-white shadow-sm sticky top-0 z-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between h-16 items-center">
                <!-- Logo -->
                <div class="flex-shrink-0 flex items-center gap-2 cursor-pointer" @click="navigateTo('/')">
                    <svg class="w-8 h-8 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2L2 22h20L12 2zm0 3.8l7.2 14.2H4.8L12 5.8z" />
                    </svg>
                    <span class="font-bold text-xl text-blue-600">CitySync</span>
                </div>

                <!-- Navigation -->
                <nav class="hidden md:flex space-x-8">
                    <NuxtLink to="/"
                        class="text-gray-600 hover:text-blue-500 px-3 py-2 text-sm font-medium transition-colors"
                        exact-active-class="text-blue-600 font-semibold">หน้าแรก</NuxtLink>
                    <NuxtLink to="/items"
                        class="text-gray-600 hover:text-blue-500 px-3 py-2 text-sm font-medium transition-colors"
                        active-class="text-blue-600 font-semibold">รายการสิ่งของ</NuxtLink>
                    <NuxtLink to="/contact"
                        class="text-gray-600 hover:text-blue-500 px-3 py-2 text-sm font-medium transition-colors"
                        active-class="text-blue-600 font-semibold">ติดต่อเรา</NuxtLink>
                </nav>

                <!-- User Actions -->
                <div class="flex items-center gap-4">
                    <!-- ปุ่ม Login / Register (ซ่อนในจอมือถือ) -->
                    <div class="hidden md:flex items-center gap-3">
                        <template v-if="!isLoggedIn || !user">
                            <NuxtLink to="/login"
                                class="text-sm font-medium text-gray-600 hover:text-blue-500 transition-colors">เข้าสู่ระบบ</NuxtLink>
                        </template>
                        <template v-else>
                            <!-- User Info -->
                            <div class="flex items-center gap-3">
                                <div class="text-right">
                                    <div class="text-sm font-medium text-gray-900">
                                        {{ user?.name || user?.email || 'ผู้ใช้' }}
                                    </div>
                                    <div class="text-xs text-gray-500">
                                        {{ user?.email || '' }}
                                    </div>
                                </div>
                                <!-- User Avatar -->
                                <div class="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                                    <span class="text-white text-sm font-medium">
                                        {{ (user?.name || user?.email || 'U').charAt(0).toUpperCase() }}
                                    </span>
                                </div>
                            </div>
                            <button @click="logout"
                                class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">ออกจากระบบ</button>
                        </template>
                    </div>

                    <!-- ปุ่ม Hamburger Menu สำหรับหน้าจอมือถือ -->
                    <button class="md:hidden text-gray-500 hover:text-blue-500 focus:outline-none">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M4 6h16M4 12h16M4 18h16"></path>
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    </header>
</template>