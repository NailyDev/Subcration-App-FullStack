<script setup>
import { ref } from 'vue'
import Header from './components/views/Header.vue'

const formData = ref({
  platform: '',
  price: '',
  date: '',
  period: ''
})

const subscriptions = ref([])

const addSubscription = async () => {
  console.log('Кнопка нажата, данные формы:', formData.value)
  
  if (!formData.value.platform || !formData.value.price) {
    alert('Заполните название и цену')
    return
  }
  
  try {
    const response = await fetch('http://localhost:3000/api/subscriptions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        platform: formData.value.platform,
        price: formData.value.price,
        date: formData.value.date,
        period: formData.value.period
      })
    })
    
    const result = await response.json()
    console.log('Ответ бэка:', result)
    alert('Подписка отправлена на бэк!')
    
  } catch (error) {
    console.error('Ошибка при отправке:', error)
    alert('Ошибка соединения с бэком. Запущен ли сервер?')
  }
  
  subscriptions.value.push({
    id: Date.now(),
    platform: formData.value.platform,
    price: formData.value.price,
    period: formData.value.period || "Не указана", 
    date: formData.value.date || "Не указана"
  })

  formData.value = {
    platform: '',
    price: '',
    date: '',
    period: ''
  }
}

const deleteSubscription = async (id) => {
  await fetch(`http://localhost:3000/api/subscriptions/${id}`, {
    method: "DELETE"
  })
  subscriptions.value = subscriptions.value.filter(sub => sub.id !== id)
}

const checkDaysLeft = async (id) => {
  try {
    const response = await fetch(`http://localhost:3000/dateCalculateSubscription/${id}`)
    const daysLeft = await response.json()
    console.log('Дней осталось:', daysLeft)
    alert(`До оплаты осталось: ${daysLeft} дней`)
  } catch (error) {
    console.error('Ошибка:', error)
    alert('Ошибка при расчете дней')
  }
}
</script> 

<template>
  <div>
    <Header />
    
    <!-- Форма создания -->
    <div class="flex items-center justify-center mt-8">
      <div class="bg-gray-500 w-[600px] rounded-lg p-6">
        <p class="text-white text-center text-xl mb-4">Создать информацию о подписке...</p>
        
        <input 
          v-model="formData.platform"
          class="w-full h-[40px] rounded mb-3 px-3" 
          type="text" 
          placeholder="Введите название платформы..."
        >
        
        <input 
          v-model="formData.price"
          class="w-full h-[40px] rounded mb-3 px-3" 
          type="number" 
          placeholder="Введите цену"
        >
        
        <input 
          v-model="formData.date"
          class="w-full h-[40px] rounded mb-3 px-3" 
          type="date" 
          placeholder="Введите дату оплаты"
        >
        
        <input 
          v-model="formData.period"
          class="w-full h-[40px] rounded mb-3 px-3" 
          type="text" 
          placeholder="Введите срок подписки (month/year)"
        >
        
        <div class="flex justify-center mt-6">
          <button 
            @click="addSubscription"
            class="cursor-pointer bg-cyan-200 px-6 py-2 rounded hover:bg-cyan-300 transition"
          >
            Отправить
          </button>
        </div>
      </div>
    </div>

    <!-- Карточки подписок -->
    <div class="container mx-auto px-4 py-8">
      <h2 class="text-2xl font-bold mb-6">Мои подписки</h2>
      
      <div v-if="subscriptions.length === 0" class="text-gray-500 text-center py-8">
        Нет подписок. Добавьте первую!
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div 
          v-for="sub in subscriptions" 
          :key="sub.id"
          class="bg-white rounded-lg shadow p-6 border border-gray-200"
        >
          <h3 class="text-xl font-bold text-gray-800 mb-2">{{ sub.platform }}</h3>
          <p class="text-gray-600">💰 Цена: {{ sub.price }} ₽</p>
          <p class="text-gray-600">📅 Дата оплаты: {{ sub.date }}</p>
          <p class="text-gray-600">⏱ Период: {{ sub.period }}</p>
          
          <!-- ✅ ДОБАВЬТЕ ЭТИ ДВЕ КНОПКИ -->
          <div class="flex gap-2 mt-4">
            <button 
              @click="checkDaysLeft(sub.id)"
              class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
            >
              Проверить дни до оплаты
            </button>
            <button 
              @click="deleteSubscription(sub.id)"
              class="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
            >
              Удалить
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>