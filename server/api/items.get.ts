export default defineEventHandler(() => {
  return {
    items: [
      {
        id: 1,
        title: 'สว่านไฟฟ้า Bosch',
        status: 'available',
        image_url: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=800&q=60',
        image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=800&q=60',
        description: 'สว่านไฟฟ้าคุณภาพสำหรับงานช่าง แบตเตอรี่ยาวนาน พร้อมฟังก์ชันความสว่างปรับได้',
        categories: {
          name: 'เครื่องมือช่าง'
        },
        brand: 'Bosch',
        type: 'อุปกรณ์ไฟฟ้า',
        condition: 'ดีเยี่ยม',
        location: 'กรุงเทพมหานคร',
        owner: 'คุณสมชาย ใจดี',
        rating: 4.5,
        reviews: 12,
        daily_rate: 150,
        weekly_rate: 900,
        deposit: 500
      },
      {
        id: 2,
        title: 'เต็นท์นอน 4 คน',
        status: 'borrowed',
        image_url: 'https://images.unsplash.com/photo-1504280387342-0a17174fa167?auto=format&fit=crop&w=800&q=60',
        image: 'https://images.unsplash.com/photo-1504280387342-0a17174fa167?auto=format&fit=crop&w=800&q=60',
        description: 'เต็นท์นอนขนาด 4 คน กันน้ำได้ พร้อมอุปกรณ์ตั้งค่าบริสุทธิ์',
        categories: {
          name: 'อุปกรณ์แคมป์ปิ้ง'
        },
        brand: 'Coleman',
        type: 'อุปกรณ์แคมป์ปิ้ง',
        condition: 'ดี',
        location: 'กรุงเทพมหานคร',
        owner: 'คุณมานี รักธรรมชาติ',
        rating: 4.2,
        reviews: 8,
        daily_rate: 200,
        weekly_rate: 1200,
        deposit: 300
      },
      {
        id: 3,
        title: 'เครื่องดูดฝุ่นไร้สาย',
        status: 'available',
        image_url: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=800&q=60',
        image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=800&q=60',
        description: 'เครื่องดูดฝุ่นไร้สาย แบตเตอรี่ใหญ่ พกพาสะดวก สำหรับใช้ในบ้านและรถยนต์',
        categories: {
          name: 'เครื่องใช้ไฟฟ้า'
        },
        brand: 'Dyson',
        type: 'เครื่องใช้ไฟฟ้า',
        condition: 'ดีเยี่ยม',
        location: 'นนทบุรี',
        owner: 'คุณวีระชา รักความสะอาด',
        rating: 4.8,
        reviews: 25,
        daily_rate: 100,
        weekly_rate: 600,
        deposit: 400
      },
      {
        id: 4,
        title: 'ชุดหนังสือพัฒนาตนเอง',
        status: 'available',
        image_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=60',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=60',
        description: 'ชุดหนังสือคลาสสิกเกี่ยวกับการพัฒนาตนเอง ทักษะและนิสัยการใช้ชีวิต',
        categories: {
          name: 'หนังสือ'
        },
        brand: 'อนุสรณ์',
        type: 'หนังสือ',
        condition: 'ดีมาก',
        location: 'เชียงใหม่',
        owner: 'คุณศิษย์ใหญ่ สอนดี',
        rating: 4.6,
        reviews: 18,
        daily_rate: 50,
        weekly_rate: 300,
        deposit: 100
      },
      {
        id: 5,
        title: 'กล้อง Mirrorless Sony A7III',
        status: 'available',
        image_url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=60',
        image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=60',
        description: 'กล้อง Mirrorless Sony A7III เซ็นเซอร์ฟูล์เฟรม 24.2MP พร้อมเลนส์ Kit',
        categories: {
          name: 'กล้องถ่ายรูป'
        },
        brand: 'Sony',
        type: 'กล้อง Mirrorless',
        condition: 'ดีเยี่ยม',
        location: 'กรุงเทพมหานคร',
        owner: 'คุณภาพ ช่างภาพ',
        rating: 4.9,
        reviews: 32,
        daily_rate: 500,
        weekly_rate: 3000,
        deposit: 2000
      },
      {
        id: 6,
        title: 'ไมโครโฟน Rode VideoMic Pro',
        status: 'available',
        image_url: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?auto=format&fit=crop&w=800&q=60',
        image: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?auto=format&fit=crop&w=800&q=60',
        description: 'ไมโครโฟน Rode VideoMic Pro สำหรับงานวิดีโอคุณภาพเสียงรบกวน',
        categories: {
          name: 'อุปกรณ์เสริม'
        },
        brand: 'Rode',
        type: 'ไมโครโฟน',
        condition: 'ดีเยี่ยม',
        location: 'กรุงเทพมหานคร',
        owner: 'คุณยุทธกร นักวิดีโอ',
        rating: 4.7,
        reviews: 15,
        daily_rate: 250,
        weekly_rate: 1500,
        deposit: 600
      }
    ]
  }
})
