document.addEventListener('DOMContentLoaded', function() {
    const plantsData = {
        'monstera': {
            title: 'Монстера',
            image:'../img/monstera.jpg',
            description: 'Тропическое растение с большими резными листьями, известное своей эффектной внешностью и воздушными корнями.',
            fullDescription: 'Монстера — одно из самых популярных комнатных растений благодаря своим большим, глянцевым, резным листьям. Родом из тропических лесов Центральной и Южной Америки. Это растение прекрасно адаптируется к комнатным условиям и может вырасти до внушительных размеров, создавая тропическую атмосферу в вашем доме.',
            careTips: [
                'Освещение: Яркий рассеянный свет, избегайте прямых солнечных лучей',
                'Полив: Умеренный, давайте верхнему слою почвы высохнуть между поливами',
                'Температура: 18-27°C, не ниже 15°C',
                'Влажность: Высокая, регулярно опрыскивайте листья',
                'Подкормка: Каждые 2 недели в весенне-летний период',
                'Пересадка: Каждые 1-2 года весной'
            ],
            benefits: [
                'Увлажняет воздух в помещении',
                'Улучшает качество воздуха, поглощая токсины',
                'Создает эффектную тропическую атмосферу',
                'Большие листья выделяют много кислорода'
            ],
            difficulty: 'Средняя',
            growthRate: 'Быстрый',
            maxHeight: 'До 2-3 метров в помещении',
            tags: ['tropical', 'large', 'beginner'],
            image: '../img/monstera.jpg'
        },
        'aloe': {
            title: 'Алоэ Вера',
            image:'../img/aloe.jpg',
            description: 'Суккулент с лечебными свойствами, известный своими толстыми мясистыми листьями, наполненными гелем.',
            fullDescription: 'Алоэ Вера — не только красивое, но и полезное растение. Его гель используется для лечения ожогов, порезов и проблем с кожей. Этот суккулент отлично подходит для начинающих, так как требует минимального ухода и хорошо переносит засуху.',
            careTips: [
                'Освещение: Яркий прямой свет, идеально подходят южные окна',
                'Полив: Редкий, глубокий полив с полной просушкой почвы',
                'Температура: 18-24°C, выдерживает до 10°C',
                'Почва: Дренированная, песчаная смесь для кактусов',
                'Размножение: Детками (отростками) у основания растения',
                'Удобрение: Раз в месяц в период роста'
            ],
            benefits: [
                'Лечебные свойства геля для кожи',
                'Очищает воздух от формальдегида и бензола',
                'Очень неприхотлив в уходе',
                'Помогает при ожогах и порезах'
            ],
            difficulty: 'Легкая',
            growthRate: 'Медленный',
            maxHeight: 'До 60 см',
            tags: ['easy', 'medicinal'],
            image: '../img/aloe.jpg'
        },
        'snake-plant': {
            title: 'Сансевиерия (Змеиная трава)',
            image:'../img/snake-plant.jpg',
            description: 'Неприхотливое растение с вертикальными жесткими листьями, отлично очищающее воздух.',
            fullDescription: 'Сансевиерия, также известная как "тещин язык", славится своей выносливостью и способностью выживать в самых неблагоприятных условиях. Особенность этого растения в том, что ночью оно выделяет кислород, что делает его идеальным для спальни.',
            careTips: [
                'Освещение: Любое, от тени до яркого света',
                'Полив: Очень редкий, зимой раз в 1-2 месяца',
                'Температура: 15-29°C, выдерживает перепады',
                'Пересадка: Только когда корни заполнят горшок',
                'Особенность: Ночью выделяет кислород',
                'Удобрение: 1-2 раза за сезон роста'
            ],
            benefits: [
                'Очищает воздух от токсинов (формальдегид, бензол)',
                'Выделяет кислород ночью, улучшая сон',
                'Идеально для спальни и офиса',
                'Почти невозможно загубить небрежным уходом'
            ],
            difficulty: 'Очень легкая',
            growthRate: 'Медленный',
            maxHeight: 'До 1.5 метров',
            tags: ['easy', 'air-purifying', 'beginner'],
            image: '../img/snake-plant.jpg'
        },
        'pothos': {
            title: 'Плющ (Потос)',
            image:'../img/.jpg',
            description: 'Вьющееся растение с сердцевидными листьями, одно из самых неприхотливых для выращивания.',
            fullDescription: 'Эпипремнум, часто называемый потосом, — идеальное растение для начинающих. Быстро растет, легко размножается и адаптируется к разным условиям. Его можно выращивать как ампельное растение в подвесных кашпо или пустить виться по опоре.',
            careTips: [
                'Освещение: Любое, кроме прямого солнца',
                'Полив: Когда верхний слой почвы подсохнет',
                'Температура: 18-24°C, минимум 12°C',
                'Влажность: Умеренная, хорошо переносит сухой воздух',
                'Размножение: Черенками в воде или почве',
                'Обрезка: Регулярная для пышности'
            ],
            benefits: [
                'Очищает воздух от формальдегида, ксилола и бензола',
                'Быстро растет и заполняет пространство',
                'Легко размножается черенками',
                'Подходит для любых помещений'
            ],
            difficulty: 'Легкая',
            growthRate: 'Быстрый',
            maxLength: 'Плети до 3-5 метров',
            tags: ['easy', 'air-purifying', 'beginner', 'climbing'],
            image: '../img/pothos.jpg'
        }
    };

    function createModal(plantId, plantData) {
        const modal = document.createElement('div');
        modal.className = 'plant-modal';
        modal.id = `${plantId}-modal`;
        
        const tagLabels = {
            'tropical': {text: 'Тропическое', class: 'tropical'},
            'large': {text: 'Крупное', class: 'large'},
            'beginner': {text: 'Для начинающих', class: 'beginner'},
            'easy': {text: 'Простой уход', class: 'easy'},
            'air-purifying': {text: 'Очищает воздух', class: 'air-purifying'},
            'medicinal': {text: 'Лечебное', class: 'medicinal'},
            'climbing': {text: 'Вьющееся', class: 'large'}
        };
        
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h2>${plantData.title}</h2>
                    <div class="plant-tags">
                        ${plantData.tags.map(tag => {
                            const tagInfo = tagLabels[tag] || {text: tag, class: 'beginner'};
                            return `<span class="tag ${tagInfo.class}">${tagInfo.text}</span>`;
                        }).join('')}
                    </div>
                    <span class="modal-close">&times;</span>
                </div>                
                <div class="modal-body">
                    <div class="modal-img">
                        <img src="${plantData.image}">
                    </div>
                    <p><strong>${plantData.description}</strong></p>
                    <p>${plantData.fullDescription}</p>
                    
                    <div class="plant-info-grid">
                        <div class="info-item">
                            <h4>Сложность ухода</h4>
                            <p>${plantData.difficulty}</p>
                        </div>
                        <div class="info-item">
                            <h4>Скорость роста</h4>
                            <p>${plantData.growthRate}</p>
                        </div>
                        <div class="info-item">
                            <h4>Максимальный размер</h4>
                            <p>${plantData.maxHeight || plantData.maxLength}</p>
                        </div>
                    </div>
                    
                    <div class="care-section">
                        <h3>Уход и содержание</h3>
                        <ul class="care-tips-list">
                            ${plantData.careTips.map(tip => `<li>${tip}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div class="benefits-section">
                        <h3>Польза и преимущества</h3>
                        <ul class="benefits-list">
                            ${plantData.benefits.map(benefit => `<li>${benefit}</li>`).join('')}
                        </ul>
                    </div>
                </div>
                <div class="modal-footer">
                    <a href="./tips.html#${plantId}-care" class="btn-details">Подробные советы по уходу</a>
                    <a href="./gallery.html" class="btn-gallery">Посмотреть в галерее</a>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        const closeBtn = modal.querySelector('.modal-close');
        closeBtn.addEventListener('click', () => {
            closeModal(modal);
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal(modal);
            }
        });
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                closeModal(modal);
            }
        });
        
        return modal;
    }
    
    function openModal(modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function closeModal(modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    Object.keys(plantsData).forEach(plantId => {
        createModal(plantId, plantsData[plantId]);
    });
    
    document.querySelectorAll('.btn-more').forEach(button => {
        button.addEventListener('click', (e) => {
            const plantId = e.target.getAttribute('data-plant');
            const modal = document.getElementById(`${plantId}-modal`);
            if (modal) {
                openModal(modal);
            }
        });
    });
    
    document.querySelectorAll('.card h3').forEach(title => {
        title.style.cursor = 'pointer';
        title.addEventListener('click', (e) => {
            const card = e.target.closest('.card');
            if (card) {
                const plantId = card.id;
                const modal = document.getElementById(`${plantId}-modal`);
                if (modal) {
                    openModal(modal);
                }
            }
        });
    });
});