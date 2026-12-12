import { test } from '@playwright/test';

const testEmails = ['','a@mail.co','','b@','cmailco','@',]
let checksPassed = 0; // let, бо значення лічильника буде змінюватися

test('Тестові дані для перевірки логіну', async () => {
    console.log ('До пушу', testEmails);
    testEmails.push('another@example.com');
    console.log ('Після пушу', testEmails);
});

test('Перевірка кількості знайдених рецептів', async () => {
   const recipesFoundText = '7';  
   const recipesFound = Number(recipesFoundText);
   const recipesAuthor = null;
   
   if (recipesFound === 0) {
      console.log ('Результатів не знайдено')
   }
   else if (recipesFound === 12) {
      console.log('Знайдено очікувану кількість рецептів')
   }
   else {
      console.log('Знайдено іншу кількість рецептів: ' + recipesFound);
   }
   console.log(recipesAuthor || 'Автор невідомий');
});

test('Перебір email через continue i break',async () => {
   testEmails.push('another@example.com'); //якщо запускати окремо третій тест
for (const email of testEmails) {
   if (email === '') {console.log('Пропущено порожній email');
   continue;
   }
   if (email === 'another@example.com') {console.log('Зупинено через push-email');
   break;
   }
   checksPassed++
   console.log('Перевірено:', email);
}
console.log('Всього перевірено:', checksPassed);
});

test('Зменшення часу приготування через цикли',async () => {
   let whileTime = 90;
   while (whileTime >= 30) {
      whileTime = whileTime - 10;
      console.log(whileTime);
   }
// Результати розійдуться якщо старотове значення одразу менше 30, while не виконається жодного разу, а do...while виконається один раз
   let cookingTime = 90;
   do { 
      cookingTime = cookingTime - 10;
      console.log(cookingTime);
   } while (cookingTime >= 30);

});

test('Зупинка на першому не валідному email',async () => {
   let checksPassed = 0;
   for (const email of testEmails) {
   if (email === '') {console.log('Пропущено порожній email');
   continue;
   }
      if (!email.includes('@')) {console.log('Невалідний email, зупинка:', email);
   break;
   }
   checksPassed++
   console.log('Перевірено:', email);
}
console.log('Всього перевірено:', checksPassed);
});