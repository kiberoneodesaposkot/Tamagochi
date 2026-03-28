// script.js - Логіка гри Тамагочі з вибором тваринки

// Отримуємо посилання на елементи DOM
const petNameElement = document.getElementById('petName');
const hungerFill = document.getElementById('hungerFill');
const moodFill = document.getElementById('moodFill');
const energyFill = document.getElementById('energyFill');
const hungerValue = document.getElementById('hungerValue');
const moodValue = document.getElementById('moodValue');
const energyValue = document.getElementById('energyValue');
const petEmoji = document.getElementById('petEmoji');
const statusMessage = document.getElementById('statusMessage');

// Кнопки
const feedBtn = document.getElementById('feedBtn');
const playBtn = document.getElementById('playBtn');
const sleepBtn = document.getElementById('sleepBtn');

// Дані про тваринок
const pets = {
    dog: {
        name: "Собачка",
        emoji: "🐶",
        happyEmoji: "🐕‍🦺",
        sadEmoji: "😢"
    },
    cat: {
        name: "Котик",
        emoji: "🐱",
        happyEmoji: "🐈",
        sadEmoji: "😿"
    },
    rabbit: {
        name: "Зайчик",
        emoji: "🐰",
        happyEmoji: "🐇",
        sadEmoji: "😔"
    },
    hamster: {
        name: "Хом'ячок",
        emoji: "🐹",
        happyEmoji: "🐭",
        sadEmoji: "😞"
    },
    bird: {
        name: "Пташка",
        emoji: "🐦",
        happyEmoji: "🕊️",
        sadEmoji: "😟"
    },
    penguin: {
        name: "Пінгвін",
        emoji: "🐧",
        happyEmoji: "🐧",
        sadEmoji: "🥺"
    }
};

let currentPet = "dog";
let petName = "Пухнастик";

// Об'єкт pet з параметрами (значення від 0 до 10)
const pet = {
    name: petName,
    fullness: 10,
    energy: 10,
    mood: 10,
    
    isAlive: function() {
        return this.fullness > 0 && this.energy > 0 && this.mood > 0;
    },
    
    clampValues: function() {
        this.fullness = Math.max(0, Math.min(10, this.fullness));
        this.energy = Math.max(0, Math.min(10, this.energy));
        this.mood = Math.max(0, Math.min(10, this.mood));
    }
};

// Функція отримання емоції на основі настрою
function getEmotion() {
    if (!pet.isAlive()) {
        return "💀";
    }
    
    if (pet.mood > 7) {
        return pets[currentPet].happyEmoji;
    } else if (pet.mood >= 4 && pet.mood <= 7) {
        return pets[currentPet].emoji;
    } else if (pet.mood >= 1 && pet.mood <= 3) {
        return pets[currentPet].sadEmoji;
    } else if (pet.mood === 0) {
        return "😭";
    }
    return pets[currentPet].emoji;
}

// Функція отримання текстового стану настрою
function getMoodText() {
    if (!pet.isAlive()) return "💔";
    if (pet.mood > 7) return "Щасливий! 🎉";
    if (pet.mood >= 4) return "Спокійний 🙂";
    if (pet.mood >= 1) return "Сумний 😔";
    return "У розпачі 😭";
}

// Функція оновлення інтерфейсу
function updateUI() {
    petNameElement.textContent = pet.name;
    
    hungerValue.textContent = Math.floor(pet.fullness);
    moodValue.textContent = Math.floor(pet.mood);
    energyValue.textContent = Math.floor(pet.energy);
    
    const hungerPercent = (pet.fullness / 10) * 100;
    const moodPercent = (pet.mood / 10) * 100;
    const energyPercent = (pet.energy / 10) * 100;
    
    hungerFill.style.width = `${hungerPercent}%`;
    moodFill.style.width = `${moodPercent}%`;
    energyFill.style.width = `${energyPercent}%`;
    
    if (pet.fullness <= 3) {
        hungerFill.style.background = "linear-gradient(90deg, #ef4444, #f97316)";
    } else {
        hungerFill.style.background = "linear-gradient(90deg, #f97316, #fbbf24)";
    }
    
    if (pet.mood <= 3) {
        moodFill.style.background = "linear-gradient(90deg, #ef4444, #f59e0b)";
    } else {
        moodFill.style.background = "linear-gradient(90deg, #3b82f6, #a855f7)";
    }
    
    if (pet.energy <= 3) {
        energyFill.style.background = "linear-gradient(90deg, #ef4444, #10b981)";
    } else {
        energyFill.style.background = "linear-gradient(90deg, #10b981, #34d399)";
    }
    
    const emotion = getEmotion();
    petEmoji.textContent = emotion;
    
    if (!pet.isAlive()) {
        statusMessage.textContent = "💔 Улюбленець втік... 💔";
        statusMessage.style.background = "#fee2e2";
        statusMessage.style.color = "#991b1b";
    } else {
        statusMessage.textContent = getMoodText();
        statusMessage.style.background = "#ede9fe";
        statusMessage.style.color = "#6b4e9e";
        
        if (pet.fullness <= 2) {
            statusMessage.textContent = "🍽️ Дуже голодний! Погодуй мене!";
            statusMessage.style.background = "#ffedd5";
            statusMessage.style.color = "#9b3412";
        } else if (pet.energy <= 2) {
            statusMessage.textContent = "😴 Дуже втомлений! Поклади спати!";
            statusMessage.style.background = "#e0f2fe";
            statusMessage.style.color = "#075985";
        } else if (pet.mood <= 2) {
            statusMessage.textContent = "😞 Дуже сумний! Пограй зі мною!";
            statusMessage.style.background = "#f1f0ff";
            statusMessage.style.color = "#5b21b6";
        }
    }
    
    petEmoji.classList.add('active');
    setTimeout(() => {
        petEmoji.classList.remove('active');
    }, 200);
}

// Функція зміни тваринки
function changePet(petType) {
    currentPet = petType;
    pet.name = pets[petType].name;
    
    // Оновлюємо активний стан в UI
    document.querySelectorAll('.pet-option').forEach(option => {
        option.classList.remove('active');
    });
    document.querySelector(`.pet-option[data-pet="${petType}"]`).classList.add('active');
    
    updateUI();
    showTempMessage(`Ви обрали ${pets[petType].name}! 🎉`, false);
}

// Функція перевірки чи улюбленець втік
function checkRunAway() {
    if (!pet.isAlive()) {
        feedBtn.disabled = true;
        playBtn.disabled = true;
        sleepBtn.disabled = true;
        
        const allBtns = [feedBtn, playBtn, sleepBtn];
        allBtns.forEach(btn => {
            btn.style.opacity = '0.6';
            btn.style.cursor = 'not-allowed';
        });
        
        statusMessage.textContent = "😭 Ваш улюбленець від вас втік! 😭";
        statusMessage.style.background = "#fee2e2";
        statusMessage.style.color = "#991b1b";
        statusMessage.style.fontWeight = "bold";
        
        petEmoji.textContent = "💔";
        
        return true;
    }
    return false;
}

// Функція показу тимчасового повідомлення
function showTempMessage(message, isError = false) {
    const originalMessage = statusMessage.textContent;
    const originalBg = statusMessage.style.background;
    const originalColor = statusMessage.style.color;
    
    statusMessage.textContent = message;
    statusMessage.style.background = isError ? "#fee2e2" : "#d9f99d";
    statusMessage.style.color = isError ? "#991b1b" : "#3f6212";
    
    setTimeout(() => {
        if (pet.isAlive()) {
            statusMessage.textContent = originalMessage;
            statusMessage.style.background = originalBg;
            statusMessage.style.color = originalColor;
        }
    }, 1500);
}

// Функція годування
function feed() {
    if (!pet.isAlive()) return;
    
    pet.fullness = Math.min(10, pet.fullness + 2);
    pet.mood = Math.min(10, pet.mood + 1);
    
    if (pet.fullness === 10 && pet.fullness - 2 >= 9) {
        pet.mood = Math.max(0, pet.mood - 1);
        showTempMessage("🍔 Ой, я переїв! Трохи засмутився...", false);
    } else {
        showTempMessage("🍎 Ням-ням! Смакота! 😋", false);
    }
    
    pet.clampValues();
    updateUI();
    checkRunAway();
}

// Функція гри
function play() {
    if (!pet.isAlive()) return;
    
    pet.mood = Math.min(10, pet.mood + 2);
    pet.energy = Math.max(0, pet.energy - 2);
    pet.fullness = Math.max(0, pet.fullness - 1);
    
    if (pet.energy <= 1 && pet.mood > 0) {
        pet.mood = Math.max(0, pet.mood - 1);
        showTempMessage("😩 Я дуже втомився від гри! Хочу спати...", false);
    } else {
        showTempMessage("🎉 Ура! Грати так весело! 🎾", false);
    }
    
    pet.clampValues();
    updateUI();
    checkRunAway();
}

// Функція сну
function sleep() {
    if (!pet.isAlive()) return;
    
    pet.energy = Math.min(10, pet.energy + 3);
    pet.mood = Math.min(10, pet.mood + 1);
    
    if (pet.energy >= 9 && pet.energy - 3 >= 7) {
        pet.mood = Math.max(0, pet.mood - 1);
        showTempMessage("💤 Виспався, але хочеться гратися!", false);
    } else {
        showTempMessage("😴 Солодких снів! Zzz... 🌙", false);
    }
    
    pet.clampValues();
    updateUI();
    checkRunAway();
}

// Функція автоматичного зниження параметрів з часом
let gameInterval;

function startAutoDecay() {
    if (gameInterval) clearInterval(gameInterval);
    
    gameInterval = setInterval(() => {
        if (!pet.isAlive()) return;
        
        let needsUpdate = false;
        
        if (pet.fullness > 0) {
            pet.fullness = Math.max(0, pet.fullness - 0.5);
            needsUpdate = true;
        }
        
        if (pet.energy > 0 && Math.random() < 0.7) {
            pet.energy = Math.max(0, pet.energy - 0.3);
            needsUpdate = true;
        }
        
        if (pet.fullness <= 2) {
            pet.mood = Math.max(0, pet.mood - 0.5);
            needsUpdate = true;
        }
        
        if (pet.energy <= 1) {
            pet.mood = Math.max(0, pet.mood - 0.4);
            needsUpdate = true;
        }
        
        if (needsUpdate) {
            pet.clampValues();
            updateUI();
            const escaped = checkRunAway();
            
            if (escaped) {
                clearInterval(gameInterval);
            }
        }
    }, 10000);
}

// Функція скидання гри (перезапуск)
function resetGame() {
    pet.fullness = 10;
    pet.energy = 10;
    pet.mood = 10;
    pet.name = pets[currentPet].name;
    
    feedBtn.disabled = false;
    playBtn.disabled = false;
    sleepBtn.disabled = false;
    
    const allBtns = [feedBtn, playBtn, sleepBtn];
    allBtns.forEach(btn => {
        btn.style.opacity = '1';
        btn.style.cursor = 'pointer';
    });
    
    updateUI();
    startAutoDecay();
    
    showTempMessage("🎉 Улюбленець повернувся! Доглядай за ним краще!", false);
}

// Ініціалізація вибору тваринки
function initPetSelector() {
    const petOptions = document.querySelectorAll('.pet-option');
    petOptions.forEach(option => {
        option.addEventListener('click', () => {
            if (pet.isAlive()) {
                const petType = option.getAttribute('data-pet');
                changePet(petType);
            } else {
                showTempMessage("Спочатку перезапустіть гру (подвійний клік на смайлик)!", true);
            }
        });
    });
    
    // Встановлюємо активну тваринку за замовчуванням
    document.querySelector('.pet-option[data-pet="dog"]').classList.add('active');
}

// Додаємо можливість перезапуску
petEmoji.addEventListener('dblclick', () => {
    if (!pet.isAlive()) {
        resetGame();
    }
});

// Додаємо обробники подій для кнопок
feedBtn.addEventListener('click', feed);
playBtn.addEventListener('click', play);
sleepBtn.addEventListener('click', sleep);

// Запуск гри
function init() {
    initPetSelector();
    updateUI();
    startAutoDecay();
}

init();