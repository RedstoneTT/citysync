<script setup>
// ตั้งค่า Title ของหน้า
useHead({ title: 'ติดต่อเรา - CitySync' })
</script>

<template>
    <div class="max-w-3xl mx-auto px-4 py-16">
        <div class="text-center mb-10">
            <h1 class="text-2xl md:text-3xl font-bold text-gray-800 mb-3">มีข้อเสนอแนะ หรือต้องการความช่วยเหลือ?</h1>
            <p class="text-gray-500">ติดต่อทีมงาน CitySync ได้เลย เราพร้อมรับฟังทุกความคิดเห็น</p>
        </div>

        <form class="space-y-6 max-w-xl mx-auto">
            <div>
                <input type="text" placeholder="ชื่อ - นามสกุล"
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white">
            </div>
            <div>
                <input type="email" placeholder="อีเมลของคุณ"
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white">
            </div>
            <div>
                <textarea rows="6" placeholder="ข้อความของคุณ..."
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white resize-none"></textarea>
            </div>

            <button type="submit"
                class="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-3 rounded-lg transition-colors">
                ส่งข้อความ
            </button>
        </form>
    </div>
</template>
