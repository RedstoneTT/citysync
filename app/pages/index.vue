<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
    <!-- Hero Section -->
    <section class="relative overflow-hidden pt-20 pb-32">
      <!-- Background Pattern -->
      <div class="absolute inset-0 bg-grid-pattern opacity-5"></div>
      <div class="absolute inset-y-0 right-1/2 -z-10 -mr-96 w-[200%] origin-top-right skew-x-[-30deg] bg-gradient-to-r from-blue-50 to-cyan-50 shadow-xl shadow-blue-600/10 ring-1 ring-blue-50 isolate overflow-hidden sm:-mr-80 lg:-mr-96" aria-hidden="true" />
      
      <div class="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 relative">
        <div class="mx-auto max-w-2xl text-center lg:max-w-4xl">
          <!-- Badge -->
          <div class="mx-auto flex max-w-fit items-center justify-center rounded-full bg-gradient-to-r from-blue-100 to-cyan-100 px-6 py-3 text-sm font-semibold text-blue-800 mb-8 shadow-lg backdrop-blur-sm border border-blue-200">
            <svg class="mr-2 h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
              <path fill-rule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clip-rule="evenodd"/>
            </svg>
            เชื่อมต่อชุมชนของคุณ
          </div>
          
          <!-- Main Title -->
          <h1 class="text-4xl font-bold tracking-tight bg-gradient-to-r from-gray-900 via-blue-800 to-cyan-800 bg-clip-text text-transparent sm:text-6xl lg:text-7xl">
            CitySync
            <span class="block mt-2 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">เชื่อมโยงเมืองของคุณ</span>
          </h1>
          
          <!-- Description -->
          <p class="mt-6 text-lg leading-8 text-gray-600 max-w-2xl mx-auto">
            แพลตฟอร์มที่ช่วยให้คุณไม่พลาดทุกข้อมูลสำคัญของเมือง ไม่ว่าจะเป็นประกาศจากหน่วยงานท้องถิ่น กิจกรรมน่าสนใจ หรือการแจ้งเตือนสาธารณะ
          </p>
          
          <!-- CTA Buttons -->
          <div class="mt-10 flex items-center justify-center gap-x-6">
            <NuxtLink
              to="/items"
              class="group relative inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 px-8 py-4 text-base font-semibold text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
              สำรวจสิ่งของ
              <span class="absolute inset-0 rounded-xl bg-white opacity-0 group-hover:opacity-20 transition-opacity"></span>
            </NuxtLink>
            <NuxtLink to="/contact" class="group inline-flex items-center gap-2 text-base font-semibold leading-6 text-gray-900 hover:text-blue-600 transition-colors">
              ติดต่อเรา 
              <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </NuxtLink>
          </div>
        </div>
        
        <!-- Hero Image -->
        <div class="mt-16 flow-root sm:mt-24">
          <div class="-m-2 rounded-2xl bg-gradient-to-br from-gray-900/5 to-gray-900/10 p-2 ring-1 ring-inset ring-gray-900/10 lg:-m-4 lg:rounded-3xl lg:p-4 backdrop-blur-sm">
            <img
              src="/tik_pitak-city-4864747_1920.jpg"
              alt="เมืองที่ทันสมัยและเชื่อมต่อ"
              class="rounded-2xl shadow-2xl ring-1 ring-gray-900/10 w-full"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="py-24 bg-white">
      <div class="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div class="text-center mb-16">
          <h2 class="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            ทำไมต้องเลือก <span class="text-blue-600">CitySync</span>
          </h2>
          <p class="mt-4 text-lg text-gray-600">
            แพลตฟอร์มที่ออกแบบมาเพื่อเชื่อมต่อชุมชนของคุณอย่างมีประสิทธิภาพ
          </p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <!-- Feature 1 -->
          <div class="group relative bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-2xl border border-blue-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            <div class="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl mb-6 group-hover:scale-110 transition-transform">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">ชุมชนที่เชื่อมต่อ</h3>
            <p class="text-gray-600">เชื่อมต่อกับเพื่อนบ้านในพื้นที่ของคุณ แลกเปลี่ยนข้อมูล และแบ่งปันทรัพยากรร่วมกัน</p>
          </div>

          <!-- Feature 2 -->
          <div class="group relative bg-gradient-to-br from-emerald-50 to-green-50 p-8 rounded-2xl border border-emerald-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            <div class="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-500 to-green-500 rounded-2xl mb-6 group-hover:scale-110 transition-transform">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">ปลอดภัยและเชื่อถือได้</h3>
            <p class="text-gray-600">ระบบตรวจสอบผู้ใช้และการจัดการที่มีมาตรฐาน ให้คุณมั่นใจในการแบ่งปันสิ่งของ</p>
          </div>

          <!-- Feature 3 -->
          <div class="group relative bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-2xl border border-purple-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            <div class="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl mb-6 group-hover:scale-110 transition-transform">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">รวดเร็วและสะดวก</h3>
            <p class="text-gray-600">ค้นหาและจองสิ่งของที่ต้องการได้อย่างรวดเร็ว ด้วยระบบที่ใช้งานง่าย</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="py-24 bg-gradient-to-br from-blue-600 to-cyan-600">
      <div class="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          <div class="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <div class="text-4xl font-bold text-white mb-2">1,200+</div>
            <div class="text-blue-100">ผู้ใช้งาน</div>
          </div>
          <div class="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <div class="text-4xl font-bold text-white mb-2">500+</div>
            <div class="text-blue-100">สิ่งของที่แบ่งปัน</div>
          </div>
          <div class="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <div class="text-4xl font-bold text-white mb-2">98%</div>
            <div class="text-blue-100">ความพึงพอใจ</div>
          </div>
          <div class="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <div class="text-4xl font-bold text-white mb-2">24/7</div>
            <div class="text-blue-100">บริการตลอดเวลา</div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-24 bg-white">
      <div class="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 text-center">
        <h2 class="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          พร้อมที่จะเริ่มต้นหรือยัง?
        </h2>
        <p class="mt-4 text-lg text-gray-600">
          เข้าร่วมชุมชน CitySync วันนี้ และเริ่มแบ่งปันสิ่งของกับเพื่อนบ้านของคุณ
        </p>
        <div class="mt-10">
          <NuxtLink
            to="/items"
            class="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 px-8 py-4 text-base font-semibold text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            เริ่มต้นใช้งานฟรี
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
            </svg>
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
// ใช้ useAuth เพื่อให้แน่ใจว่า auth state ถูกโหลด
const { user, isLoggedIn } = useAuth()

// ทำการ refresh auth state เมื่อเข้าหน้าแรก
onMounted(async () => {
  const { refresh } = useAuth()
  await refresh().catch(() => {})
})

useHead({
  title: 'CitySync - เชื่อมโยงเมืองของคุณ',
  meta: [
    { name: 'description', content: 'แพลตฟอร์มที่ช่วยให้คุณไม่พลาดทุกข้อมูลสำคัญของเมือง ไม่ว่าจะเป็นประกาศจากหน่วยงานท้องถิ่น กิจกรรมน่าสนใจ หรือการแจ้งเตือนสาธารณะ' }
  ]
})
</script>
