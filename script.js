document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM fully loaded and parsed');

    // Initialize the application
    initApp();

    // Add debug logging for button clicks
    document.getElementById('login-btn').addEventListener('click', function() {
        console.log('Login button clicked');
    });

    document.getElementById('register-btn').addEventListener('click', function() {
        console.log('Register button clicked');
    });

    // Sample job data
    const sampleJobs = [
        {
            id: 1,
            title: "Senior Frontend Разработчик",
            company: "TechNova",
            location: "Москва",
            salary: "180 000 - 250 000 ₽",
            description: "Требуется опытный frontend разработчик для работы с современным стеком: React, TypeScript, Next.js. Опыт работы от 5 лет, знание Redux, GraphQL будет плюсом.",
            tags: ["React", "TypeScript", "Next.js", "Redux", "GraphQL"],
            type: "full-time",
            datePosted: "2024-03-15"
        },
        {
            id: 2,
            title: "Backend Разработчик (Node.js)",
            company: "CloudSolutions",
            location: "Санкт-Петербург",
            salary: "200 000 - 280 000 ₽",
            description: "Ищем backend разработчика с опытом работы с Node.js, Express и микросервисной архитектурой. Знание Docker, Kubernetes и AWS обязательно.",
            tags: ["Node.js", "Express", "Docker", "Kubernetes", "AWS"],
            type: "full-time",
            datePosted: "2024-03-10"
        },
        {
            id: 3,
            title: "Full Stack Разработчик",
            company: "DigitalAgency Pro",
            location: "Екатеринбург",
            salary: "150 000 - 220 000 ₽",
            description: "Нужен full stack разработчик для работы над веб-приложениями. Опыт с React и Node.js обязателен. Знание TypeScript будет преимуществом.",
            tags: ["React", "Node.js", "TypeScript", "Full Stack"],
            type: "full-time",
            datePosted: "2024-03-12"
        },
        {
            id: 4,
            title: "Python Разработчик (ML)",
            company: "DataScience Inc",
            location: "Новосибирск",
            salary: "160 000 - 240 000 ₽",
            description: "Требуется Python разработчик для работы с данными и машинным обучением. Опыт с Django/Flask, TensorFlow/PyTorch обязателен.",
            tags: ["Python", "Django", "Machine Learning", "TensorFlow", "Data Science"],
            type: "full-time",
            datePosted: "2024-03-08"
        },
        {
            id: 5,
            title: "DevOps Инженер",
            company: "CloudTech",
            location: "Казань",
            salary: "220 000 - 300 000 ₽",
            description: "Ищем DevOps инженера с опытом работы с AWS, Kubernetes и CI/CD. Знание Terraform и Ansible будет плюсом.",
            tags: ["DevOps", "AWS", "Kubernetes", "CI/CD", "Terraform"],
            type: "full-time",
            datePosted: "2024-03-14"
        },
        {
            id: 6,
            title: "UI/UX Дизайнер",
            company: "CreativeMinds",
            location: "Москва",
            salary: "120 000 - 180 000 ₽",
            description: "Требуется UI/UX дизайнер для создания пользовательских интерфейсов. Опыт с Figma, Adobe XD обязателен. Знание motion design будет преимуществом.",
            tags: ["UI/UX", "Figma", "Adobe XD", "Design", "Prototyping"],
            type: "full-time",
            datePosted: "2024-03-05"
        },
        {
            id: 7,
            title: "React Разработчик",
            company: "WebInnovations",
            location: "Удаленно",
            salary: "140 000 - 200 000 ₽",
            description: "Ищем React разработчика для удаленной работы. Опыт с React Hooks, Redux Toolkit обязателен. Знание TypeScript приветствуется.",
            tags: ["React", "Redux", "TypeScript", "Frontend", "Remote"],
            type: "remote",
            datePosted: "2024-03-07"
        },
        {
            id: 8,
            title: "Java Разработчик",
            company: "EnterpriseSolutions",
            location: "Самара",
            salary: "130 000 - 190 000 ₽",
            description: "Требуется Java разработчик для работы над корпоративными приложениями. Опыт с Spring Framework обязателен.",
            tags: ["Java", "Spring", "Hibernate", "Backend", "Enterprise"],
            type: "full-time",
            datePosted: "2024-03-06"
        }
    ];

    // Application state
    let appState = {
        jobs: [...sampleJobs],
        currentUser: null,
        favorites: [],
        userJobs: [],
        currentView: 'home'
    };

    // DOM elements
    const elements = {
        // Views
        homeView: document.getElementById('home-view'),
        allJobsView: document.getElementById('all-jobs-view'),
        favoritesView: document.getElementById('favorites-view'),
        employersView: document.getElementById('employers-view'),
        profileView: document.getElementById('profile-view'),
        postJobView: document.getElementById('post-job-view'),

        // Job containers
        jobCards: document.getElementById('job-cards'),
        allJobsCards: document.getElementById('all-jobs-cards'),
        favoritesCards: document.getElementById('favorites-cards'),
        employerJobsCards: document.getElementById('employer-jobs-cards'),

        // Empty states
        emptyFavorites: document.getElementById('empty-favorites'),
        emptyEmployerJobs: document.getElementById('empty-employer-jobs'),

        // Search
        jobSearchInput: document.getElementById('job-search'),
        locationSearchInput: document.getElementById('location-search'),
        searchBtn: document.getElementById('search-btn'),

        // Auth buttons
        loginBtn: document.getElementById('login-btn'),
        registerBtn: document.getElementById('register-btn'),

        // User menu
        userMenu: document.getElementById('user-menu'),
        userMenuBtn: document.getElementById('user-menu-btn'),
        userMenuDropdown: document.getElementById('user-menu-dropdown'),
        userName: document.getElementById('user-name'),
        logoutBtn: document.getElementById('logout-btn'),

        // Profile
        profileName: document.getElementById('profile-name'),
        profileEmail: document.getElementById('profile-email'),
        profileType: document.getElementById('profile-type'),
        profileJoinDate: document.getElementById('profile-join-date'),

        // Modals
        loginModal: document.getElementById('login-modal'),
        registerModal: document.getElementById('register-modal'),
        loginModalClose: document.getElementById('login-modal-close'),
        registerModalClose: document.getElementById('register-modal-close'),

        // Forms
        loginForm: document.getElementById('login-form'),
        registerForm: document.getElementById('register-form'),
        postJobForm: document.getElementById('post-job-form'),

        // Modal switches
        showRegisterFromLogin: document.getElementById('show-register-from-login'),
        showLoginFromRegister: document.getElementById('show-login-from-register'),

        // Post job buttons
        postJobBtn: document.getElementById('post-job-btn'),
        postJobBtn2: document.getElementById('post-job-btn-2'),
        postJobBtn3: document.getElementById('post-job-btn-3'),

        // Toast
        toast: document.getElementById('toast'),
        toastMessage: document.getElementById('toast-message'),

        // Counters
        jobsCount: document.getElementById('jobs-count'),
        favoritesCount: document.getElementById('favorites-count')
    };

    // Initialize the app
    function initApp() {
        // Load data from localStorage
        loadFromLocalStorage();

        // Set up event listeners
        setupEventListeners();

        // Display initial jobs
        displayJobs(appState.jobs, elements.jobCards);

        // Update counters
        updateCounters();

        // Check if user is logged in
        checkAuthState();
    }

    // Load data from localStorage
    function loadFromLocalStorage() {
        const savedState = localStorage.getItem('jobHubState');
        if (savedState) {
            appState = JSON.parse(savedState);
        }

        // Load favorites
        const savedFavorites = localStorage.getItem('jobHubFavorites');
        if (savedFavorites) {
            appState.favorites = JSON.parse(savedFavorites);
        }

        // Load user jobs
        const savedUserJobs = localStorage.getItem('jobHubUserJobs');
        if (savedUserJobs) {
            appState.userJobs = JSON.parse(savedUserJobs);
        }
    }

    // Save data to localStorage
    function saveToLocalStorage() {
        localStorage.setItem('jobHubState', JSON.stringify(appState));
        localStorage.setItem('jobHubFavorites', JSON.stringify(appState.favorites));
        localStorage.setItem('jobHubUserJobs', JSON.stringify(appState.userJobs));
    }

    // Set up event listeners
    function setupEventListeners() {
        // Navigation
        document.querySelectorAll('nav a, .view-all-btn, [data-view]').forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const view = this.getAttribute('data-view') || this.textContent.trim().toLowerCase();
                switchView(view);
            });
        });

        // Search functionality
        elements.searchBtn.addEventListener('click', filterJobs);
        elements.jobSearchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                filterJobs();
            }
        });
        elements.locationSearchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                filterJobs();
            }
        });

        // Auth buttons
        elements.loginBtn.addEventListener('click', showLoginModal);
        elements.registerBtn.addEventListener('click', showRegisterModal);

        // Modal closes
        elements.loginModalClose.addEventListener('click', hideLoginModal);
        elements.registerModalClose.addEventListener('click', hideRegisterModal);

        // Modal switches
        elements.showRegisterFromLogin.addEventListener('click', function() {
            hideLoginModal();
            showRegisterModal();
        });

        elements.showLoginFromRegister.addEventListener('click', function() {
            hideRegisterModal();
            showLoginModal();
        });

        // Forms
        elements.loginForm.addEventListener('submit', handleLogin);
        elements.registerForm.addEventListener('submit', handleRegister);
        elements.postJobForm.addEventListener('submit', handlePostJob);

        // Post job buttons
        elements.postJobBtn.addEventListener('click', function() {
            if (appState.currentUser && appState.currentUser.type === 'employer') {
                switchView('post-job');
            } else {
                showToast('Для размещения вакансий нужна регистрация как работодатель');
                showRegisterModal();
            }
        });

        if (elements.postJobBtn2) {
            elements.postJobBtn2.addEventListener('click', function() {
                if (appState.currentUser && appState.currentUser.type === 'employer') {
                    switchView('post-job');
                } else {
                    showToast('Для размещения вакансий нужна регистрация как работодатель');
                    showRegisterModal();
                }
            });
        }

        if (elements.postJobBtn3) {
            elements.postJobBtn3.addEventListener('click', function() {
                if (appState.currentUser && appState.currentUser.type === 'employer') {
                    switchView('post-job');
                } else {
                    showToast('Для размещения вакансий нужна регистрация как работодатель');
                    showRegisterModal();
                }
            });
        }

        // User menu
        elements.userMenuBtn.addEventListener('click', toggleUserMenu);
        elements.logoutBtn.addEventListener('click', handleLogout);

        // Close modals when clicking outside
        elements.loginModal.addEventListener('click', function(e) {
            if (e.target === elements.loginModal) {
                hideLoginModal();
            }
        });

        elements.registerModal.addEventListener('click', function(e) {
            if (e.target === elements.registerModal) {
                hideRegisterModal();
            }
        });
    }

    // Check authentication state
    function checkAuthState() {
        if (appState.currentUser) {
            // User is logged in
            elements.loginBtn.classList.add('hidden');
            elements.registerBtn.classList.add('hidden');
            elements.userMenu.classList.remove('hidden');

            // Update user info
            elements.userName.textContent = appState.currentUser.name;

            // Show appropriate navigation based on user type
            if (appState.currentUser.type === 'employer') {
                document.querySelector('nav a[data-view="employers"]').classList.remove('hidden');
            }
        } else {
            // User is not logged in
            elements.loginBtn.classList.remove('hidden');
            elements.registerBtn.classList.remove('hidden');
            elements.userMenu.classList.add('hidden');
        }
    }

    // Switch between views
    function switchView(view) {
        // Hide all views
        document.querySelectorAll('.view').forEach(v => v.classList.add('hidden'));
        document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));

        // Show selected view
        const viewElement = document.getElementById(`${view}-view`);
        if (viewElement) {
            viewElement.classList.remove('hidden');
            appState.currentView = view;

            // Update active nav link
            const navLink = document.querySelector(`nav a[data-view="${view}"]`);
            if (navLink) {
                navLink.classList.add('active');
            }

            // Handle specific view logic
            switch (view) {
                case 'home':
                    displayJobs(appState.jobs.slice(0, 6), elements.jobCards);
                    break;
                case 'all-jobs':
                    displayJobs(appState.jobs, elements.allJobsCards);
                    elements.jobsCount.textContent = `${appState.jobs.length} вакансий`;
                    break;
                case 'favorites':
                    displayFavorites();
                    break;
                case 'employers':
                    displayEmployerJobs();
                    break;
                case 'profile':
                    displayProfile();
                    break;
                case 'post-job':
                    // Clear form
                    elements.postJobForm.reset();
                    break;
            }
        }
    }

    // Display jobs
    function displayJobs(jobs, container) {
        container.innerHTML = '';

        if (jobs.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">🔍</div>
                    <h3>Вакансий не найдено</h3>
                    <p>Попробуйте изменить параметры поиска</p>
                </div>
            `;
            return;
        }

        jobs.forEach(job => {
            const jobCard = createJobCard(job);
            container.appendChild(jobCard);
        });
    }

    // Create job card element
    function createJobCard(job) {
        const jobCard = document.createElement('div');
        jobCard.className = 'job-card fade-in';
        jobCard.dataset.jobId = job.id;

        const isFavorite = appState.favorites.some(fav => fav.id === job.id);
        const isUserJob = appState.currentUser && appState.userJobs.some(userJob => userJob.id === job.id);

        jobCard.innerHTML = `
            <div class="job-card-header">
                <div>
                    <h3 class="job-title">${job.title}</h3>
                    <div class="job-company">${job.company}</div>
                </div>
                ${isUserJob ? '<span class="job-badge">Ваша вакансия</span>' : ''}
            </div>
            <div class="job-meta">
                <div class="job-location">
                    <i class="fas fa-map-marker-alt"></i> ${job.location}
                </div>
                <div class="job-salary">
                    <i class="fas fa-money-bill-wave"></i> ${job.salary}
                </div>
            </div>
            <p class="job-description">${job.description}</p>
            <div class="job-tags">
                ${job.tags.map(tag => `<span class="job-tag">${tag}</span>`).join('')}
            </div>
            <div class="job-actions">
                <button class="btn-favorite ${isFavorite ? 'active' : ''}" data-job-id="${job.id}">
                    <i class="far fa-heart"></i> ${isFavorite ? 'В избранном' : 'В избранное'}
                </button>
                <button class="btn-apply">
                    <i class="fas fa-paper-plane"></i> Откликнуться
                </button>
            </div>
        `;

        // Add event listener for favorite button
        const favoriteBtn = jobCard.querySelector('.btn-favorite');
        favoriteBtn.addEventListener('click', function() {
            toggleFavorite(job.id);
        });

        return jobCard;
    }

    // Filter jobs based on search criteria
    function filterJobs() {
        const jobSearchTerm = elements.jobSearchInput.value.toLowerCase();
        const locationSearchTerm = elements.locationSearchInput.value.toLowerCase();

        const filteredJobs = appState.jobs.filter(job => {
            const matchesJob = job.title.toLowerCase().includes(jobSearchTerm) ||
                              job.description.toLowerCase().includes(jobSearchTerm) ||
                              job.tags.some(tag => tag.toLowerCase().includes(jobSearchTerm));

            const matchesLocation = job.location.toLowerCase().includes(locationSearchTerm);

            return matchesJob && matchesLocation;
        });

        if (appState.currentView === 'home') {
            displayJobs(filteredJobs.slice(0, 6), elements.jobCards);
        } else if (appState.currentView === 'all-jobs') {
            displayJobs(filteredJobs, elements.allJobsCards);
            elements.jobsCount.textContent = `${filteredJobs.length} вакансий`;
        }
    }

    // Toggle favorite status
    function toggleFavorite(jobId) {
        if (!appState.currentUser) {
            showToast('Для добавления в избранное нужно авторизоваться');
            showLoginModal();
            return;
        }

        const jobIndex = appState.favorites.findIndex(fav => fav.id === jobId);
        const job = appState.jobs.find(j => j.id === jobId);

        if (jobIndex === -1) {
            // Add to favorites
            appState.favorites.push(job);
            showToast('Вакансия добавлена в избранное');
        } else {
            // Remove from favorites
            appState.favorites.splice(jobIndex, 1);
            showToast('Вакансия удалена из избранного');
        }

        saveToLocalStorage();
        updateCounters();

        // Update UI
        if (appState.currentView === 'home') {
            displayJobs(appState.jobs.slice(0, 6), elements.jobCards);
        } else if (appState.currentView === 'all-jobs') {
            displayJobs(appState.jobs, elements.allJobsCards);
        } else if (appState.currentView === 'favorites') {
            displayFavorites();
        }
    }

    // Display favorites
    function displayFavorites() {
        if (appState.favorites.length === 0) {
            elements.favoritesCards.innerHTML = '';
            elements.emptyFavorites.classList.remove('hidden');
        } else {
            elements.emptyFavorites.classList.add('hidden');
            displayJobs(appState.favorites, elements.favoritesCards);
        }
        updateCounters();
    }

    // Display employer's jobs
    function displayEmployerJobs() {
        if (appState.userJobs.length === 0) {
            elements.employerJobsCards.innerHTML = '';
            elements.emptyEmployerJobs.classList.remove('hidden');
        } else {
            elements.emptyEmployerJobs.classList.add('hidden');
            displayJobs(appState.userJobs, elements.employerJobsCards);
        }
    }

    // Display profile
    function displayProfile() {
        if (appState.currentUser) {
            elements.profileName.textContent = appState.currentUser.name;
            elements.profileEmail.textContent = appState.currentUser.email;

            const typeText = appState.currentUser.type === 'job-seeker' ? 'Соискатель' : 'Работодатель';
            elements.profileType.textContent = typeText;

            const joinDate = new Date(appState.currentUser.joinDate).toLocaleDateString('ru-RU');
            elements.profileJoinDate.textContent = joinDate;
        }
    }

    // Update counters
    function updateCounters() {
        elements.favoritesCount.textContent = `${appState.favorites.length} избранных`;
    }

// Show login modal
    function showLoginModal() {
        elements.loginModal.classList.add('active');
    }

    // Hide login modal
    function hideLoginModal() {
        elements.loginModal.classList.remove('active');
        elements.loginForm.reset();
    }

    // Show register modal
    function showRegisterModal() {
        elements.registerModal.classList.add('active');
    }

    // Hide register modal
    function hideRegisterModal() {
        elements.registerModal.classList.remove('active');
        elements.registerForm.reset();
    }

    // Expose functions globally for inline handlers
    window.showLoginModal = showLoginModal;
    window.showRegisterModal = showRegisterModal;

    // Add simple test functions for debugging
    window.testLogin = function() {
        console.log('Test login function called');
        alert('Login button test - function is working!');
        showLoginModal();
    };

    window.testRegister = function() {
        console.log('Test register function called');
        alert('Register button test - function is working!');
        showRegisterModal();
    };

    // Toggle user menu
    function toggleUserMenu() {
        elements.userMenuDropdown.classList.toggle('active');
    }

    // Handle login
    function handleLogin(e) {
        e.preventDefault();

        const email = elements.loginForm.querySelector('#login-email').value;
        const password = elements.loginForm.querySelector('#login-password').value;
        const type = elements.loginForm.querySelector('#login-type').value;

        // In a real app, this would be an API call
        // For demo purposes, we'll use a simple check
        const users = JSON.parse(localStorage.getItem('jobHubUsers')) || [];

        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            appState.currentUser = user;
            saveToLocalStorage();
            checkAuthState();
            hideLoginModal();
            showToast(`Добро пожаловать, ${user.name}!`);
            switchView('home');
        } else {
            showToast('Неверный email или пароль');
        }
    }

    // Handle registration
    function handleRegister(e) {
        e.preventDefault();

        const name = elements.registerForm.querySelector('#register-name').value;
        const email = elements.registerForm.querySelector('#register-email').value;
        const password = elements.registerForm.querySelector('#register-password').value;
        const type = elements.registerForm.querySelector('#register-type').value;

        // Check if user already exists
        const users = JSON.parse(localStorage.getItem('jobHubUsers')) || [];
        const userExists = users.some(u => u.email === email);

        if (userExists) {
            showToast('Пользователь с таким email уже существует');
            return;
        }

        // Create new user
        const newUser = {
            id: Date.now(),
            name,
            email,
            password,
            type,
            joinDate: new Date().toISOString()
        };

        users.push(newUser);
        localStorage.setItem('jobHubUsers', JSON.stringify(users));

        // Auto-login the new user
        appState.currentUser = newUser;
        saveToLocalStorage();
        checkAuthState();
        hideRegisterModal();
        showToast(`Регистрация успешна! Добро пожаловать, ${name}!`);
        switchView('home');
    }

    // Handle logout
    function handleLogout() {
        appState.currentUser = null;
        saveToLocalStorage();
        checkAuthState();
        switchView('home');
        showToast('Вы успешно вышли из аккаунта');
    }

    // Handle post job
    function handlePostJob(e) {
        e.preventDefault();

        if (!appState.currentUser || appState.currentUser.type !== 'employer') {
            showToast('Только работодатели могут размещать вакансии');
            return;
        }

        const job = {
            id: Date.now(),
            title: elements.postJobForm.querySelector('#job-title').value,
            company: elements.postJobForm.querySelector('#job-company').value,
            location: elements.postJobForm.querySelector('#job-location').value,
            salary: elements.postJobForm.querySelector('#job-salary').value || 'По договоренности',
            description: elements.postJobForm.querySelector('#job-description').value,
            tags: elements.postJobForm.querySelector('#job-tags').value.split(',').map(tag => tag.trim()),
            type: elements.postJobForm.querySelector('#job-type').value,
            datePosted: new Date().toISOString(),
            postedBy: appState.currentUser.id
        };

        // Add to jobs and user jobs
        appState.jobs.unshift(job);
        appState.userJobs.unshift(job);

        saveToLocalStorage();
        showToast('Вакансия успешно размещена!');
        elements.postJobForm.reset();
        switchView('employers');
    }

    // Show toast notification
    function showToast(message) {
        elements.toastMessage.textContent = message;
        elements.toast.classList.add('active');

        setTimeout(() => {
            elements.toast.classList.remove('active');
        }, 3000);
    }

    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
        if (!elements.userMenu.contains(e.target)) {
            elements.userMenuDropdown.classList.remove('active');
        }
    });
});