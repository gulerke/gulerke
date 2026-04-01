// Глобальные переменные
let currentUser = null;
let tasks = [
    {
        id: 1,
        title: "Колледж сайтының веб-нұсқасын жасау",
        category: "web",
        description: "Біздің колледж үшін заманауи веб-сайт жасау керек. Responsive дизайн, анимациялар және барлық қажетті бөлімдер болуы тиіс.",
        price: 25000,
        deadline: 10,
        image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=200&fit=crop",
        author: "Айдар",
        applications: 3
    },
     {
        id: 3,
        title: "Мобильді қосымша жасау",
        category: "web",
        description: "Сіздің идеяңызға сәйкес Android/IOS қосымша жасап беремін.",
        price: 9000,
        deadline: 14,
        image: "https://api.ust.kz/storage/files/materials/pptx/image/2025/march/d07/174134322281-2.jpeg",
        author: "Айдар",
        applications: 3
    },
     {
        id: 3,
        title: "Интернет-дүкен жасау",
        category: "web",
        description: "Тауарларды қосып,төлем жүйесін орнатылған онлайн дүкен.",
        price: 10000,
        deadline: 12,
        image: "https://avatars.mds.yandex.net/get-altay/5479384/2a0000017e8b99cfcaf0f6e27e0300eaeb8e/XXL_height",
        author: "Айдар",
        applications: 3
    },
     {
        id: 3,
        title: "WordPress сайт баптау",
        category: "web",
        description: "Сайтқа шаблон орнату,контент енгізу және плагин баптау.",
        price: 9000,
        deadline: 7,
        image: "https://i.ytimg.com/vi/QgJgmUPXRkE/maxresdefault.jpg",
        author: "Айдар",
        applications: 3
    },
    {
        id: 3,
        title: "Баннер/SMM пост жасау",
        category: "web",
        description: "Instagram,Facebook үшін креативті баннерлер жасау.",
        price: 5000,
        deadline: 2,
        image: "https://mir-s3-cdn-cf.behance.net/project_modules/1400/df9405102061923.5f2d8e9f1262e.jpg",
        author: "Айдар",
        applications: 3
    },
     {
        id: 3,
        title: "Курстық диплом жасау",
        category: "web",
        description: "Тапсырыс бойынша жұмысты жазып,презентация дайындау.",
        price: 12000,
        deadline: 5,
        image: "https://0701.static.prezi.com/preview/v2/h6e64muyavin75ef5mzmf7akwd6jc3sachvcdoaizecfr3dnitcq_3_0.png",
        author: "Айдар",
        applications: 3
    },
    {
        id: 3,
        title: "Презентация жасау",
        category: "web",
        description: "PowerPoint немесе Google Slides презентациясын кәсіби түрде жасау.",
        price: "8000",
        deadline: 3,
        image: "https://i.ytimg.com/vi/lHUhtWgossk/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGFcgXyhlMA8=&rs=AOn4CLAZS4TX2jNbwN5s9UCJJKvAjnuTHwss",
        author: "Айдар",
        applications: 3
    },
    {
        id: 2,
        title: "Логотип және брендбук дизайны",
        category: "design",
        description: "Колледж фриланс платформасы үшін логотип және толық брендбук жасау. Векторлық форматта, түрлі өлшемдерде.",
        price: 15000,
        deadline: 5,
        image: "https://images.unsplash.com/photo-1542744173-8e7f37783b62?w=400&h=200&fit=crop",
        author: "Аружан",
        applications: 7
    }
];

// ✅ ИНИЦИАЛИЗАЦИЯ ПРИ ЗАГРУЗКЕ
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Колледж Фриланс іске қосылды!');
    
    initAuth();
    initTabs();
    initFilters();
    initAddTaskForm();
    renderTasks();
    checkAuthState();
});

function checkAuthState() {
    const userData = localStorage.getItem('collegeFreelanceUser');
    if (userData) {
        currentUser = JSON.parse(userData);
        showMainContent();
        updateProfileButton();
    } else {
        showAuthModal();
    }
}

function showMainContent() {
    document.getElementById('authModal').style.display = 'none';
    document.getElementById('mainContent').classList.add('show');
}

function showAuthModal() {
    document.getElementById('authModal').style.display = 'flex';
    document.getElementById('mainContent').classList.remove('show');
}

function updateProfileButton() {
    const profileBtn = document.getElementById('profileBtn');
    profileBtn.innerHTML = `<i class="fas fa-user-circle"></i> ${currentUser.username}`;
    document.getElementById('logoutBtn').style.display = 'flex';
}

// ✅ АВТОРИЗАЦИЯ
function initAuth() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const closeAuth = document.getElementById('closeAuth');
    const logoutBtn = document.getElementById('logoutBtn');

    // Табы авторизации
    document.querySelectorAll('.tab-btn').forEach(tab => {
        tab.addEventListener('click', function() {
            document.querySelectorAll('.tab-btn').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
            this.classList.add('active');
            document.getElementById(this.dataset.tab + 'Form').classList.add('active');
        });
    });

    // Логин
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const username = this.querySelector('input[type="text"]').value;
        const password = this.querySelector('input[type="password"]').value;
        
        if (username && password.length >= 4) {
            currentUser = { username, role: 'student' };
            localStorage.setItem('collegeFreelanceUser', JSON.stringify(currentUser));
            showMainContent();
            updateProfileButton();
            renderTasks();
            alert('✅ Сәтті кіру!');
        } else {
            alert('❌ Қате мәліметтер!');
        }
    });

    // Регистрация
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const inputs = this.querySelectorAll('input');
        if (inputs[0].value && inputs[1].value && inputs[2].value.length >= 4 && inputs[3].value) {
            currentUser = {
                username: inputs[0].value,
                email: inputs[1].value,
                group: inputs[3].value,
                role: 'student'
            };
            localStorage.setItem('collegeFreelanceUser', JSON.stringify(currentUser));
            showMainContent();
            updateProfileButton();
            renderTasks();
            alert('✅ Тіркелу сәтті!');
        } else {
            alert('❌ Барлық өрістерді толтырыңыз!');
        }
    });

    // Кнопки
    closeAuth.addEventListener('click', () => currentUser ? showMainContent() : null);
    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('collegeFreelanceUser');
        location.reload();
    });
}

// ✅ ВКЛАДКИ - ГЛАВНАЯ ФУНКЦИЯ!
// ✅ ИСПРАВЛЕННЫЕ ВКЛАДКИ
function initTabs() {
    document.querySelectorAll('.nav-btn[data-tab]').forEach(btn => {
        btn.addEventListener('click', function() {
            const tabName = this.dataset.tab;
            console.log('🔄 Кнопка:', tabName);

            // Активная кнопка
            document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            // ✅ ИСПРАВЛЕНИЕ: правильные ID вкладок
            const tabMapping = {
                'freelance': 'freelanceTab',
                'add-task': 'addTaskTab',     // ← БЫЛО add-taskTab, стало addTaskTab
                'myorders': 'myOrdersTab'
            };

            const targetTabId = tabMapping[tabName] || tabName + 'Tab';
            const targetTab = document.getElementById(targetTabId);
            
            // Скрываем все вкладки
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            
            if (targetTab) {
                targetTab.classList.add('active');
                console.log('✅ Вкладка найдена:', targetTabId);
            } else {
                console.error('❌ Вкладка НЕ НАЙДЕНА:', targetTabId);
                // Показываем первую вкладку по умолчанию
                document.getElementById('freelanceTab').classList.add('active');
            }
        });
    });

    // Авто-открытие первой вкладки
    setTimeout(() => {
        document.querySelector('.nav-btn[data-tab="freelance"]').classList.add('active');
        document.getElementById('freelanceTab').classList.add('active');
    }, 100);
}

// ✅ ФИЛЬТРЫ
function initFilters() {
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const sortFilter = document.getElementById('sortFilter');

    function filterTasks() {
        let filtered = [...tasks];
        
        // Поиск
        if (searchInput.value) {
            const term = searchInput.value.toLowerCase();
            filtered = filtered.filter(task => 
                task.title.toLowerCase().includes(term) || 
                task.description.toLowerCase().includes(term)
            );
        }

        // Категория
        if (categoryFilter.value) {
            filtered = filtered.filter(task => task.category === categoryFilter.value);
        }

        // Сортировка
        const sort = sortFilter.value;
        filtered.sort((a, b) => {
            if (sort === 'price-low') return a.price - b.price;
            if (sort === 'price-high') return b.price - a.price;
            return b.id - a.id;
        });

        renderTasks(filtered);
    }

    searchInput.addEventListener('input', filterTasks);
    categoryFilter.addEventListener('change', filterTasks);
    sortFilter.addEventListener('change', filterTasks);
}

// ✅ ФОРМА ДОБАВЛЕНИЯ ЗАДАЧ - ОСНОВНАЯ!
function initAddTaskForm() {
    const form = document.getElementById('addTaskForm');
    const imageInput = document.getElementById('taskImage');
    const preview = document.getElementById('imagePreview');

    // Предпросмотр изображения
    imageInput.addEventListener('change', function() {
        if (this.files[0]) {
            const reader = new FileReader();
            reader.onload = e => {
                preview.innerHTML = `<img src="${e.target.result}" style="max-width:100%;max-height:200px;border-radius:12px;">`;
            };
            reader.readAsDataURL(this.files[0]);
        }
    });

    // Отправка формы
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (!currentUser) {
            alert('❌ Алдымен кіріңіз!');
            return;
        }

        const newTask = {
            id: Date.now(),
            title: document.getElementById('taskTitle').value,
            category: document.getElementById('taskCategory').value,
            description: document.getElementById('taskDescription').value,
            price: parseInt(document.getElementById('taskPrice').value),
            deadline: parseInt(document.getElementById('taskDeadline').value),
            image: imageInput.files[0] ? URL.createObjectURL(imageInput.files[0]) : tasks[0].image,
            author: currentUser.username,
            applications: 0
        };

        tasks.unshift(newTask);
        this.reset();
        preview.innerHTML = '<i class="fas fa-image" style="font-size: 48px; color: #d1d5db;"></i><div style="margin-top: 12px; color: #6b7280;">Суретті таңдаңыз</div>';
        renderTasks();
        
        alert(`✅ "${newTask.title}" қосылды!\n💰 ${newTask.price.toLocaleString()}₸`);
    });
}

// ✅ ОТОБРАЖЕНИЕ ЗАДАЧ
function renderTasks(taskList = tasks) {
    const grid = document.getElementById('tasksGrid');
    grid.innerHTML = '';

    taskList.forEach(task => {
        const card = document.createElement('div');
        card.className = 'task-card';
        card.onclick = () => showTaskDetails(task);

        const categories = {web: 'Веб даму', design: 'Дизайн', mobile: 'Мобильді', content: 'Контент', other: 'Басқа'};
        
        card.innerHTML = `
            <img src="${task.image}" alt="${task.title}" class="task-image" onerror="this.src='https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=200&fit=crop'">
            <div class="task-content">
                <div class="task-category">${categories[task.category]}</div>
                <div class="task-title">${task.title}</div>
                <div class="task-description">${task.description}</div>
                <div class="task-footer">
                    <div class="task-price">${task.price.toLocaleString()} ₸</div>
                    <div class="task-deadline">${task.deadline} күн</div>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Модальные окна
function showTaskDetails(task) {
    document.getElementById('taskDetailContent').innerHTML = `
        <img src="${task.image}" class="task-detail-image">
        <h1 class="task-detail-title">${task.title}</h1>
        <div class="task-detail-category">${{web: 'Веб даму', design: 'Дизайн', mobile: 'Мобильді', content: 'Контент', other: 'Басқа'}[task.category]}</div>
        <p class="task-detail-description">${task.description}</p>
        <div class="task-detail-meta">
            <div class="task-detail-price">${task.price.toLocaleString()} ₸</div>
            <div class="task-detail-deadline">⏰ ${task.deadline} күн</div>
        </div>
        <div class="action-buttons">
            <button class="btn-primary" onclick="applyForTask(${task.id})">Заявка беру</button>
            <button class="btn-secondary" onclick="hideTaskModal()">Жабу</button>
        </div>
    `;
    document.getElementById('taskModal').style.display = 'flex';
}

function hideTaskModal() {
    document.getElementById('taskModal').style.display = 'none';
}

function applyForTask(taskId) {
    const task = tasks.find(t => t.id === taskId);
    alert(`✅ "${task.title}" - заявка жіберілді!`);
}

// Профиль
document.getElementById('profileBtn').addEventListener('click', function(e) {
    e.stopPropagation();
    alert(`👤 ${currentUser.username}\n📚 ${currentUser.group || 'Топ белгісіз'}\n🎓 Студент`);
});

// Модальные окна
document.getElementById('closeTaskModal').addEventListener('click', hideTaskModal);
document.getElementById('taskModal').addEventListener('click', function(e) {
    if (e.target === this) hideTaskModal();
});
