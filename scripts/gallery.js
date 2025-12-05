document.addEventListener('DOMContentLoaded', function() {
    const galleryData = [
        {
            id: 1,
            title: "Монстера в гостиной",
            image: "../img/monstera-v-interere.jpg",
            alt: "Монстера в гостиной",
            category: ["tropical", "air-purifying"],
            description: "Большая монстера создает тропическую атмосферу в современном интерьере.",
            likes: 156,
            location: "Гостиная",
            size: "Крупное растение"
        },
        {
            id: 2,
            title: "Алоэ на подоконнике",
            image: "../img/aloe-gallery.jpg",
            alt: "Алоэ на подоконнике",
            category: ["succulent", "air-purifying"],
            description: "Алоэ Вера на солнечном подоконнике кухни.",
            likes: 89,
            location: "Кухня",
            size: "Среднее растение"
        },
        {
            id: 3,
            title: "Змеиная трава в офисе",
            image: "../img/snake-plant-gallery.jpg",
            alt: "Змеиная трава в офисе",
            category: ["air-purifying"],
            description: "Сансевиерия в минималистичном офисном пространстве.",
            likes: 123,
            location: "Офис",
            size: "Высокое растение"
        },
        {
            id: 4,
            title: "Плющ на полке",
            image: "../img/pothos-gallery.jpg",
            alt: "Плющ на полке",
            category: ["air-purifying", "tropical"],
            description: "Эпипремнум украшает книжную полку в гостиной.",
            likes: 98,
            location: "Гостиная",
            size: "Вьющееся растение"
        },
        {
            id: 5,
            title: "Фикус в спальне",
            image: "../img/fikus-gallery.jpg",
            alt: "Фикус в спальне",
            category: ["tropical"],
            description: "Фикус Бенджамина добавляет уюта в спальню.",
            likes: 145,
            location: "Спальня",
            size: "Крупное дерево"
        },
        {
            id: 6,
            title: "Кактусы на рабочем столе",
            image: "../img/kaktus-gallery.jpg",
            alt: "Кактусы на рабочем столе",
            category: ["succulent"],
            description: "Коллекция мини-кактусов украшает домашний офис.",
            likes: 112,
            location: "Рабочий стол",
            size: "Миниатюрные"
        },
        {
            id: 7,
            title: "Орхидея в ванной",
            image: "../img/orxideya-gallery.jpg",
            alt: "Орхидея в ванной",
            category: ["flowering", "tropical"],
            description: "Белая орхидея цветет в хорошо освещенной ванной комнате.",
            likes: 178,
            location: "Ванная",
            size: "Цветущее растение"
        },
        {
            id: 8,
            title: "Папоротник в подвесном кашпо",
            image: "../img/paporotnik-gallery.jpg",
            alt: "Папоротник в подвесном кашпо",
            category: ["tropical"],
            description: "Нефролепис в подвесном кашпо создает зеленый водопад.",
            likes: 92,
            location: "Балкон",
            size: "Ампельное растение"
        },
        {
            id: 9,
            title: "Денежное дерево",
            image: "../img/money-tree-gallery.jpg",
            alt: "Денежное дерево",
            category: ["succulent"],
            description: "Толстянка приносит удачу в интерьер прихожей.",
            likes: 134,
            location: "Прихожая",
            size: "Древовидное"
        },
        {
            id: 10,
            title: "Хлорофитум",
            image: "../img/hlorofitum-gallery.jpg",
            alt: "Хлорофитум",
            category: ["air-purifying"],
            description: "Хлорофитум — чемпион по очистке воздуха.",
            likes: 167,
            location: "Кухня",
            size: "Среднее растение"
        },
        {
            id: 11,
            title: "Спатифиллум цветет",
            image: "../img/spatifillum-gallery.jpg",
            alt: "Спатифиллум цветет",
            category: ["flowering", "air-purifying"],
            description: "Женское счастье цветет белыми цветами в гостиной.",
            likes: 156,
            location: "Гостиная",
            size: "Цветущее растение"
        },
        {
            id: 12,
            title: "Зеленая стена",
            image: "../img/green-wall-gallery.jpg",
            alt: "Зеленая стена",
            category: ["tropical", "air-purifying"],
            description: "Вертикальное озеленение в городской квартире.",
            likes: 289,
            location: "Гостиная",
            size: "Композиция"
        }
    ];

    const galleryContainer = document.getElementById('galleryContainer');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const viewButtons = document.querySelectorAll('.view-btn');
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxDesc = document.getElementById('lightboxDesc');
    const uploadBtn = document.getElementById('uploadBtn');
    const fileInput = document.getElementById('fileInput');

    let currentFilter = 'all';
    let currentView = 'masonry';
    let currentImageIndex = 0;

    function initGallery() {
        renderGallery();
        setupFilters();
        setupViewControls();
        setupLightbox();
        setupUpload();
    }

    function renderGallery() {
        galleryContainer.innerHTML = '';
        galleryContainer.className = `gallery-container ${currentView}-view`;
        
        const filteredData = filterGalleryData();
        
        if (filteredData.length === 0) {
            galleryContainer.innerHTML = `
                <div class="gallery-empty">
                    <i class="fas fa-leaf"></i>
                    <h3>Растений не найдено</h3>
                    <p>Попробуйте выбрать другой фильтр</p>
                </div>
            `;
            return;
        }

        filteredData.forEach((item, index) => {
            const galleryItem = createGalleryItem(item, index);
            galleryContainer.appendChild(galleryItem);
        });
    }

    function filterGalleryData() {
        if (currentFilter === 'all') {
            return galleryData;
        }
        return galleryData.filter(item => item.category.includes(currentFilter));
    }

    function createGalleryItem(item, index) {
        const div = document.createElement('div');
        div.className = 'gallery-item';
        div.dataset.index = index;
        
        const tags = item.category.map(cat => {
            const tagNames = {
                'tropical': 'Тропическое',
                'succulent': 'Суккулент',
                'flowering': 'Цветущее',
                'air-purifying': 'Очищает воздух'
            };
            return `<span class="plant-tag plant-tag-${cat}">${tagNames[cat]}</span>`;
        }).join('');

        div.innerHTML = `
            <img src="${item.image}" alt="${item.alt}" loading="lazy">
            <div class="gallery-item-overlay">
                <div class="plant-tags">${tags}</div>
                <h3>${item.title}</h3>
                <p>${item.description}</p>
                <div class="item-meta">
                    <span><i class="fas fa-map-marker-alt"></i> ${item.location}</span>
                    <span><i class="fas fa-heart"></i> ${item.likes}</span>
                </div>
            </div>
        `;

        div.addEventListener('click', () => openLightbox(index));
        return div;
    }

    function setupFilters() {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                filterButtons.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                currentFilter = this.dataset.filter;
                renderGallery();
            });
        });
    }

    function setupViewControls() {
        viewButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                viewButtons.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                currentView = this.dataset.view;
                renderGallery();
            });
        });
    }

    function setupLightbox() {
        const closeBtn = lightbox.querySelector('.lightbox-close');
        const prevBtn = lightbox.querySelector('.lightbox-prev');
        const nextBtn = lightbox.querySelector('.lightbox-next');
        const likeBtn = lightbox.querySelector('.btn-like');
        const downloadBtn = lightbox.querySelector('.btn-download');

        closeBtn.addEventListener('click', closeLightbox);
        prevBtn.addEventListener('click', showPrevImage);
        nextBtn.addEventListener('click', showNextImage);
        
        likeBtn.addEventListener('click', function() {
            this.classList.toggle('liked');
            const icon = this.querySelector('i');
            const span = this.querySelector('span');
            if (this.classList.contains('liked')) {
                icon.className = 'fas fa-heart';
                span.textContent = 'Понравилось';
            } else {
                icon.className = 'far fa-heart';
                span.textContent = 'Лайк';
            }
        });

        downloadBtn.addEventListener('click', downloadImage);

        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });

        document.addEventListener('keydown', function(e) {
            if (!lightbox.classList.contains('active')) return;
            
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') showPrevImage();
            if (e.key === 'ArrowRight') showNextImage();
        });
    }

    function openLightbox(index) {
        currentImageIndex = parseInt(index);
        const item = filterGalleryData()[currentImageIndex];
        
        lightboxImage.src = item.image;
        lightboxImage.alt = item.alt;
        lightboxTitle.textContent = item.title;
        lightboxDesc.textContent = item.description;
        
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    function showPrevImage() {
        const filteredData = filterGalleryData();
        currentImageIndex = (currentImageIndex - 1 + filteredData.length) % filteredData.length;
        const item = filteredData[currentImageIndex];
        
        lightboxImage.src = item.image;
        lightboxImage.alt = item.alt;
        lightboxTitle.textContent = item.title;
        lightboxDesc.textContent = item.description;
    }

    function showNextImage() {
        const filteredData = filterGalleryData();
        currentImageIndex = (currentImageIndex + 1) % filteredData.length;
        const item = filteredData[currentImageIndex];
        
        lightboxImage.src = item.image;
        lightboxImage.alt = item.alt;
        lightboxTitle.textContent = item.title;
        lightboxDesc.textContent = item.description;
    }

    function downloadImage() {
        const link = document.createElement('a');
        link.href = lightboxImage.src;
        link.download = lightboxTitle.textContent.toLowerCase().replace(/\s+/g, '-') + '.jpg';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    function setupUpload() {
        uploadBtn.addEventListener('click', () => fileInput.click());
        
        fileInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                if (file.size > 5 * 1024 * 1024) {
                    alert('Файл слишком большой. Максимальный размер - 5MB');
                    return;
                }
                
                if (!['image/jpeg', 'image/png', 'image/jpg'].includes(file.type)) {
                    alert('Поддерживаются только JPG и PNG форматы');
                    return;
                }
                
                const reader = new FileReader();
                reader.onload = function(e) {
                    alert('Изображение успешно загружено! После модерации оно появится в галерее.');
                };
                reader.readAsDataURL(file);
                
                fileInput.value = '';
            }
        });
    }

    function addImageToGallery(imageSrc, fileName) {
        const newItem = {
            id: galleryData.length + 1,
            title: fileName.replace(/\.[^/.]+$/, ""),
            image: imageSrc,
            alt: fileName,
            category: ["new"],
            description: "Новое добавленное растение",
            likes: 0,
            location: "Ваш дом",
            size: "Новое растение"
        };
        
        galleryData.unshift(newItem);
        renderGallery();
    }

    initGallery();
});