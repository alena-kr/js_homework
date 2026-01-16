
  // варіант якщо НЕ бачити згенеровані числа (тобто неможна перевірити чи правильно все порахувало)
function checkProbabilityTheory(count) {
   let evenCount = 0; // кількість парних чисел
   let oddCount = 0; // кількість непарних чисел

    for (let i = 0; i < count; i++) {
        // Цикл for виконається count разів. Кожен прохід циклу — це одне випадкове число; 
        // випадкове число від 100 до 1000 включно
        let randomNumber = Math.floor(Math.random() * (1000 - 100 + 1)) + 100; // в дужках отримуємо кількість можливих чисел 901 а потім додаємо 100
        //тому що у нас максимум 1000 

        if (randomNumber % 2 === 0) { // визначаємо чи парне. Якщо число ділиться на 2 без залишку, то воно парне
            evenCount++; // далі збільшуємо на одиницю число
        } else {
            oddCount++;
        }
    }

    let evenPercent = (evenCount / count) * 100;
    let oddPercent = (oddCount / count) * 100;

    console.log("Кількість згенерованих чисел:", count);
    console.log("Парних чисел:", evenCount);
    console.log("Не парних чисел:", oddCount);
    console.log("Відсоток парних:", evenPercent.toFixed(2) + "%");
    console.log("Відсоток не парних:", oddPercent.toFixed(2) + "%"); // округляємо до двух знаків після коми
}
    // ВИКЛИК ФУНКЦІЇ щоб вивести результат
   checkProbabilityTheory(10) 


   //********************************************************************************************************************************* 
   // цікаво ж побачити чи правильно розрахувало тому нижче варіант коли можна побачити згенеровані числа
   function checkProbabilityTheory(count) {
    let evenCount = 0;
    let oddCount = 0;
    let numbers = []; // масив, щоб зберігати всі числа. цю тему ми детально вчили на минулому занятті, але по-іншому не знаю як це зробити  

    for (let i = 0; i < count; i++) {
        let randomNumber = Math.floor(Math.random() * (1000 - 100 + 1)) + 100;
        numbers.push(randomNumber); // додаємо число в масив. теж проходили на минулому занятті

        if (randomNumber % 2 === 0) {
            evenCount++;
        } else {
            oddCount++;
        }
    }
// Виводимо числа (кожне на окремий рядок)
    console.log("Згенеровані числа:");
    for (let i = 0; i < numbers.length; i++) {
        console.log(numbers[i]);
    }
    //Виводимо підсумки
    console.log("Згенеровано чисел:", count);
    console.log("Парних чисел:", evenCount);
    console.log("Непарних чисел:", oddCount);


// Відсоток парних і непарних
    let evenPercent = (evenCount / count) * 100;
    let oddPercent = (oddCount / count) * 100;
    console.log("Відсоток парних:", evenPercent.toFixed(2) + "%");
    console.log("Відсоток непарних:", oddPercent.toFixed(2) + "%");

}
// Виклик функції для 10 чисел
checkProbabilityTheory(10); 