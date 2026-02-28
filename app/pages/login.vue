<script setup>
import { ref } from 'vue'

definePageMeta({ layout: false })

useHead({ title: 'Sign In' })

const email = ref('cremecotta@gmail.com')
const password = ref('1234')
const showPassword = ref(false)

const { login } = useAuth()

const errorMessage = ref('')
const isSubmitting = ref(false)

const handleLogin = async () => {
    errorMessage.value = ''
    isSubmitting.value = true

    try {
        await login(email.value, password.value)
        await navigateTo('/home')
    } catch (e) {
        errorMessage.value = e?.data?.message || e?.statusMessage || e?.message || 'Login failed'
    } finally {
        isSubmitting.value = false
    }
}
</script>

<template>
    <div
        class="min-h-screen relative flex items-center justify-center p-4 bg-gradient-to-br from-[#7eb6ff] via-[#a3b1ff] to-[#e0f2fe] overflow-hidden">
        <div class="bg-white rounded-[2rem] p-8 sm:p-10 max-w-[420px] w-full shadow-2xl relative z-10">
            <div class="text-center mb-8">
                <h1 class="text-2xl font-bold text-gray-900 mb-2">Welcome Back!</h1>
                <p class="text-sm text-gray-400 font-medium">Sign in with admin / 1234</p>
            </div>

            <form @submit.prevent="handleLogin" class="space-y-5">
                <div>
                    <label class="block text-xs font-bold text-gray-700 mb-1.5 ml-1">Email</label>
                    <input v-model="email" type="email" placeholder="your@email.com"
                        class="w-full px-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/50 focus:border-[#3b82f6] transition-all"
                        required autocomplete="email">
                </div>

                <div>
                    <label class="block text-xs font-bold text-gray-700 mb-1.5 ml-1">Password</label>
                    <div class="relative">
                        <input v-model="password" :type="showPassword ? 'text' : 'password'" placeholder="1234"
                            class="w-full pl-4 pr-10 py-3 bg-gray-50/50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/50 focus:border-[#3b82f6] transition-all"
                            required autocomplete="current-password">
                        <button type="button" @click="showPassword = !showPassword"
                            class="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600">
                            <svg v-if="!showPassword" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 10.05 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                            </svg>
                            <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                        </button>
                    </div>
                </div>

                <button type="submit" :disabled="isSubmitting"
                    class="w-full bg-[#3b82f6] hover:bg-[#2563eb] disabled:opacity-60 text-white font-medium py-3 rounded-xl transition-all mt-4 shadow-md shadow-[#3b82f6]/30">
                    {{ isSubmitting ? 'Signing in...' : 'Sign in' }}
                </button>

                <p v-if="errorMessage" class="text-sm text-red-600 text-center">{{ errorMessage }}</p>

                <div class="text-center text-xs font-medium text-gray-500 pt-2">
                    <NuxtLink to="/home" class="text-[#3b82f6] font-bold hover:underline">Back to home</NuxtLink>
                </div>
            </form>
        </div>
    </div>
</template>
