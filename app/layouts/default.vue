<template>
    <div class="min-h-screen bg-gray-50 font-sans">
        <Navbar />
        
        <!-- Page Content -->
        <main>
            <slot /> <!-- เนื้อหาของแต่ละ page จะมาแทรกตรงนี้ -->
        </main>
    </div>
</template>