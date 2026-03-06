/* ========================================
   EXPLORADOR DE ANIMALES — LÓGICA PRINCIPAL
   ======================================== */

// ==========================================
// DATOS SEMILLA
// ==========================================

const CATEGORIAS_SEED = [
    // Vertebrados
    {
        id: 'mamiferos', nombre: 'Mamíferos', icono: '🦁', color: '#e67e22', tipo: 'vertebrado',
        subcategorias: ['Felinos', 'Caninos', 'Primates', 'Mamíferos marinos', 'Herbívoros', 'Carnívoros']
    },
    {
        id: 'aves', nombre: 'Aves', icono: '🦜', color: '#2ecc71', tipo: 'vertebrado',
        subcategorias: ['Aves tropicales', 'Aves rapaces', 'Aves acuáticas', 'Aves pequeñas']
    },
    {
        id: 'reptiles', nombre: 'Reptiles', icono: '🦎', color: '#27ae60', tipo: 'vertebrado',
        subcategorias: ['Serpientes', 'Lagartos', 'Tortugas', 'Cocodrilos']
    },
    {
        id: 'anfibios', nombre: 'Anfibios', icono: '🐸', color: '#16a085', tipo: 'vertebrado',
        subcategorias: ['Ranas', 'Sapos', 'Salamandras']
    },
    {
        id: 'peces', nombre: 'Peces', icono: '🐠', color: '#3498db', tipo: 'vertebrado',
        subcategorias: ['Peces tropicales', 'Peces de agua dulce', 'Tiburones', 'Peces de arrecife']
    },
    // Invertebrados
    {
        id: 'insectos', nombre: 'Insectos', icono: '🦋', color: '#9b59b6', tipo: 'invertebrado',
        subcategorias: ['Mariposas', 'Escarabajos', 'Hormigas', 'Abejas', 'Libélulas']
    },
    {
        id: 'aranas', nombre: 'Arañas', icono: '🕷️', color: '#2c3e50', tipo: 'invertebrado',
        subcategorias: ['Tarántulas', 'Arañas tejedoras', 'Arañas saltarinas']
    },
    {
        id: 'crustaceos', nombre: 'Crustáceos', icono: '🦀', color: '#e74c3c', tipo: 'invertebrado',
        subcategorias: ['Cangrejos', 'Langostas', 'Camarones']
    },
    {
        id: 'moluscos', nombre: 'Moluscos', icono: '🐙', color: '#8e44ad', tipo: 'invertebrado',
        subcategorias: ['Pulpos', 'Caracoles', 'Almejas']
    },
    {
        id: 'gusanos', nombre: 'Gusanos', icono: '🪱', color: '#795548', tipo: 'invertebrado',
        subcategorias: ['Lombrices', 'Gusanos marinos']
    },
    {
        id: 'medusas', nombre: 'Medusas', icono: '🪼', color: '#00bcd4', tipo: 'invertebrado',
        subcategorias: ['Medusas de mar', 'Medusas de agua dulce']
    },
    {
        id: 'estrellas', nombre: 'Estrellas de mar', icono: '⭐', color: '#ff9800', tipo: 'invertebrado',
        subcategorias: ['Estrellas comunes', 'Erizos de mar']
    },
];

const ANIMALES_SEED = [
    // === MAMÍFEROS ===
    {
        id: 'leon', nombre: 'León', categoriaId: 'mamiferos', subcategoria: 'Felinos', emoji: '🦁',
        imagen: '', descripcion: 'El león es conocido como el rey de la selva. Vive en manadas y es un gran cazador.',
        habitat: 'Sabana africana', comida: 'Carne (cebras, antílopes)', peso: '190 kg', tamaño: '1.2 m de alto',
        color: 'Dorado', pais: 'Kenia, Tanzania', curiosidades: ['Los leones pueden dormir hasta 20 horas al día', 'Solo los machos tienen melena', 'Un rugido se puede escuchar a 8 km de distancia'],
        creadoPorUsuario: false, calificacion: 5
    },
    {
        id: 'elefante', nombre: 'Elefante Africano', categoriaId: 'mamiferos', subcategoria: 'Herbívoros', emoji: '🐘',
        imagen: '', descripcion: 'El elefante africano es el animal terrestre más grande del mundo.',
        habitat: 'Sabana y bosques', comida: 'Hierbas, frutas, corteza', peso: '6,000 kg', tamaño: '3.3 m de alto',
        color: 'Gris', pais: 'África subsahariana', curiosidades: ['Tienen una memoria increíble', 'Pueden vivir hasta 70 años', 'Sus orejas les ayudan a regular la temperatura'],
        creadoPorUsuario: false, calificacion: 5
    },
    {
        id: 'delfin', nombre: 'Delfín', categoriaId: 'mamiferos', subcategoria: 'Mamíferos marinos', emoji: '🐬',
        imagen: '', descripcion: 'Los delfines son mamíferos marinos muy inteligentes y juguetones.',
        habitat: 'Océanos y mares', comida: 'Peces y calamares', peso: '200 kg', tamaño: '2.5 m de largo',
        color: 'Gris plateado', pais: 'Todos los océanos', curiosidades: ['Duermen con un ojo abierto', 'Se comunican con silbidos', 'Pueden nadar a 60 km/h'],
        creadoPorUsuario: false, calificacion: 5
    },
    {
        id: 'jirafa', nombre: 'Jirafa', categoriaId: 'mamiferos', subcategoria: 'Herbívoros', emoji: '🦒',
        imagen: '', descripcion: 'La jirafa es el animal más alto del mundo, con un cuello que puede medir 2 metros.',
        habitat: 'Sabana africana', comida: 'Hojas de acacia', peso: '1,200 kg', tamaño: '5.5 m de alto',
        color: 'Amarillo con manchas marrones', pais: 'África Oriental', curiosidades: ['Cada jirafa tiene un patrón único de manchas', 'Su lengua mide 50 cm', 'Solo duermen 30 minutos al día'],
        creadoPorUsuario: false, calificacion: 4
    },
    {
        id: 'lobo', nombre: 'Lobo Gris', categoriaId: 'mamiferos', subcategoria: 'Caninos', emoji: '🐺',
        imagen: '', descripcion: 'El lobo gris es un depredador social que vive en manadas organizadas.',
        habitat: 'Bosques y montañas', comida: 'Ciervos, alces, conejos', peso: '45 kg', tamaño: '80 cm de alto',
        color: 'Gris plateado', pais: 'Canadá, Rusia, Europa', curiosidades: ['Pueden aullar a diferentes tonos para comunicarse', 'Corren hasta 65 km/h', 'Las manadas tienen un líder llamado alfa'],
        creadoPorUsuario: false, calificacion: 4
    },
    {
        id: 'gorila', nombre: 'Gorila', categoriaId: 'mamiferos', subcategoria: 'Primates', emoji: '🦍',
        imagen: '', descripcion: 'El gorila es el primate más grande del mundo y comparte 98% de ADN con los humanos.',
        habitat: 'Selva tropical', comida: 'Frutas, hojas, tallos', peso: '160 kg', tamaño: '1.7 m de alto',
        color: 'Negro (espalda plateada los machos)', pais: 'Congo, Ruanda, Uganda', curiosidades: ['Cada gorila tiene una huella nasal única', 'Construyen nidos para dormir cada noche', 'Son muy pacíficos a pesar de su tamaño'],
        creadoPorUsuario: false, calificacion: 5
    },

    // === AVES ===
    {
        id: 'tucan', nombre: 'Tucán', categoriaId: 'aves', subcategoria: 'Aves tropicales', emoji: '🦜',
        imagen: '', descripcion: 'El tucán es famoso por su enorme pico colorido que puede medir 20 cm.',
        habitat: 'Selva tropical', comida: 'Frutas, insectos, huevos', peso: '500 g', tamaño: '50 cm',
        color: 'Negro con pico naranja y amarillo', pais: 'Costa Rica, Brasil, Colombia', curiosidades: ['Su pico grande es muy liviano por dentro', 'Duerme metiendo el pico bajo el ala', 'Vive en grupos de hasta 6 tucanes'],
        creadoPorUsuario: false, calificacion: 5
    },
    {
        id: 'aguila', nombre: 'Águila Real', categoriaId: 'aves', subcategoria: 'Aves rapaces', emoji: '🦅',
        imagen: '', descripcion: 'El águila real es una de las aves más poderosas, con una vista increíble.',
        habitat: 'Montañas y acantilados', comida: 'Conejos, ardillas, peces', peso: '5 kg', tamaño: '90 cm, envergadura 2 m',
        color: 'Marrón dorado', pais: 'México, España, EE.UU.', curiosidades: ['Puede ver a una presa a 3 km de distancia', 'Vuela a velocidades de 320 km/h en picada', 'Sus nidos pueden pesar hasta 1 tonelada'],
        creadoPorUsuario: false, calificacion: 5
    },
    {
        id: 'flamenco', nombre: 'Flamenco', categoriaId: 'aves', subcategoria: 'Aves acuáticas', emoji: '🦩',
        imagen: '', descripcion: 'El flamenco es un ave elegante conocida por su color rosa y por pararse en una pata.',
        habitat: 'Lagos salados y lagunas', comida: 'Algas, camarones, larvas', peso: '3.5 kg', tamaño: '1.2 m de alto',
        color: 'Rosa intenso', pais: 'América del Sur, África, España', curiosidades: ['Su color rosa viene de lo que come', 'Pueden dormir parados en una pata', 'Nacen de color gris y se vuelven rosas'],
        creadoPorUsuario: false, calificacion: 4
    },
    {
        id: 'buho', nombre: 'Búho', categoriaId: 'aves', subcategoria: 'Aves rapaces', emoji: '🦉',
        imagen: '', descripcion: 'El búho es un ave nocturna con una visión y audición extraordinarias.',
        habitat: 'Bosques, desiertos, campos', comida: 'Ratones, insectos, peces', peso: '2 kg', tamaño: '50 cm',
        color: 'Marrón y blanco', pais: 'Todo el mundo', curiosidades: ['Puede girar su cabeza 270 grados', 'Vuela sin hacer ruido', 'Sus ojos no pueden moverse, por eso gira la cabeza'],
        creadoPorUsuario: false, calificacion: 4
    },

    // === REPTILES ===
    {
        id: 'tortuga', nombre: 'Tortuga Marina', categoriaId: 'reptiles', subcategoria: 'Tortugas', emoji: '🐢',
        imagen: '', descripcion: 'Las tortugas marinas son reptiles antiguos que viajan miles de kilómetros por el océano.',
        habitat: 'Océanos tropicales', comida: 'Medusas, algas, esponjas', peso: '150 kg', tamaño: '1 m de largo',
        color: 'Verde y marrón', pais: 'Océanos del mundo', curiosidades: ['Pueden vivir más de 100 años', 'Regresan a la misma playa donde nacieron para poner huevos', 'Lloran para eliminar la sal del agua de mar'],
        creadoPorUsuario: false, calificacion: 5
    },
    {
        id: 'cocodrilo', nombre: 'Cocodrilo del Nilo', categoriaId: 'reptiles', subcategoria: 'Cocodrilos', emoji: '🐊',
        imagen: '', descripcion: 'El cocodrilo del Nilo es uno de los reptiles más grandes y poderosos del mundo.',
        habitat: 'Ríos, lagos y pantanos', comida: 'Peces, aves, mamíferos', peso: '750 kg', tamaño: '5 m de largo',
        color: 'Verde oscuro', pais: 'Egipto, Kenia, Madagascar', curiosidades: ['Pueden vivir hasta 70 años', 'Tienen la mordida más fuerte del mundo animal', 'A pesar de su tamaño, son muy rápidos'],
        creadoPorUsuario: false, calificacion: 4
    },
    {
        id: 'camaleon', nombre: 'Camaleón', categoriaId: 'reptiles', subcategoria: 'Lagartos', emoji: '🦎',
        imagen: '', descripcion: 'El camaleón es famoso por cambiar de color y por sus ojos que se mueven independientemente.',
        habitat: 'Bosques tropicales', comida: 'Insectos', peso: '150 g', tamaño: '25 cm',
        color: 'Variable (verde, marrón, amarillo)', pais: 'Madagascar, África', curiosidades: ['Cada ojo puede mirar en diferente dirección', 'Su lengua es más larga que su cuerpo', 'Cambian de color según su estado de ánimo'],
        creadoPorUsuario: false, calificacion: 5
    },

    // === ANFIBIOS ===
    {
        id: 'rana-dardo', nombre: 'Rana Dardo Venenosa', categoriaId: 'anfibios', subcategoria: 'Ranas', emoji: '🐸',
        imagen: '', descripcion: 'Las ranas dardo son pequeñas pero muy coloridas y venenosas.',
        habitat: 'Selva tropical', comida: 'Hormigas, termitas, ácaros', peso: '30 g', tamaño: '2.5 cm',
        color: 'Azul, rojo, amarillo, verde brillante', pais: 'Colombia, Ecuador, Brasil', curiosidades: ['Su veneno era usado por indígenas en dardos', 'Son del tamaño de una uña', 'Los colores brillantes advierten a los depredadores'],
        creadoPorUsuario: false, calificacion: 5
    },
    {
        id: 'salamandra', nombre: 'Salamandra', categoriaId: 'anfibios', subcategoria: 'Salamandras', emoji: '🦎',
        imagen: '', descripcion: 'La salamandra es un anfibio que puede regenerar partes de su cuerpo.',
        habitat: 'Bosques húmedos, cerca de ríos', comida: 'Insectos, gusanos, babosas', peso: '20 g', tamaño: '20 cm',
        color: 'Negro con manchas amarillas', pais: 'Europa, América del Norte', curiosidades: ['Pueden regenerar extremidades perdidas', 'Respiran a través de la piel', 'Algunas especies pueden vivir hasta 50 años'],
        creadoPorUsuario: false, calificacion: 4
    },

    // === PECES ===
    {
        id: 'pez-payaso', nombre: 'Pez Payaso', categoriaId: 'peces', subcategoria: 'Peces de arrecife', emoji: '🐠',
        imagen: '', descripcion: 'El pez payaso vive entre las anémonas y es famoso por la película "Buscando a Nemo".',
        habitat: 'Arrecifes de coral', comida: 'Algas, plancton, pequeños crustáceos', peso: '50 g', tamaño: '10 cm',
        color: 'Naranja con franjas blancas', pais: 'Australia, Filipinas, Indonesia', curiosidades: ['Las anémonas lo protegen con sus tentáculos venenosos', 'Viven en grupos con una hembra dominante', 'Pueden cambiar de sexo'],
        creadoPorUsuario: false, calificacion: 5
    },
    {
        id: 'tiburon-ballena', nombre: 'Tiburón Ballena', categoriaId: 'peces', subcategoria: 'Tiburones', emoji: '🦈',
        imagen: '', descripcion: 'El tiburón ballena es el pez más grande del mundo, pero solo come plancton.',
        habitat: 'Océanos tropicales', comida: 'Plancton y peces pequeños', peso: '20,000 kg', tamaño: '12 m de largo',
        color: 'Azul gris con puntos blancos', pais: 'México, Filipinas, Australia', curiosidades: ['Es el pez más grande que existe', 'A pesar de su tamaño, es completamente inofensivo', 'Cada tiburón ballena tiene un patrón único de puntos'],
        creadoPorUsuario: false, calificacion: 5
    },

    // === INSECTOS ===
    {
        id: 'mariposa-monarca', nombre: 'Mariposa Monarca', categoriaId: 'insectos', subcategoria: 'Mariposas', emoji: '🦋',
        imagen: '', descripcion: 'La mariposa monarca realiza una de las migraciones más impresionantes del mundo.',
        habitat: 'Praderas y bosques', comida: 'Néctar de flores', peso: '0.5 g', tamaño: '10 cm de envergadura',
        color: 'Naranja con negro y blanco', pais: 'Canadá, EE.UU., México', curiosidades: ['Migran hasta 4,000 km cada año', 'Son venenosas para los depredadores', 'Pueden recordar el camino de migración sin haberlo aprendido'],
        creadoPorUsuario: false, calificacion: 5
    },
    {
        id: 'abeja', nombre: 'Abeja', categoriaId: 'insectos', subcategoria: 'Abejas', emoji: '🐝',
        imagen: '', descripcion: 'Las abejas son insectos fundamentales para la polinización y producen miel.',
        habitat: 'Colmenas en prados y jardines', comida: 'Néctar y polen', peso: '0.1 g', tamaño: '1.5 cm',
        color: 'Amarillo con rayas negras', pais: 'Todo el mundo', curiosidades: ['Una colmena puede tener hasta 60,000 abejas', 'Comunican la ubicación de flores con una danza', 'Para hacer 1 kg de miel visitan 4 millones de flores'],
        creadoPorUsuario: false, calificacion: 4
    },

    // === CRUSTÁCEOS ===
    {
        id: 'cangrejo', nombre: 'Cangrejo Ermitaño', categoriaId: 'crustaceos', subcategoria: 'Cangrejos', emoji: '🦀',
        imagen: '', descripcion: 'El cangrejo ermitaño usa conchas vacías de caracol como su casa.',
        habitat: 'Playas y costas', comida: 'Algas, restos de comida, gusanos', peso: '200 g', tamaño: '10 cm',
        color: 'Rojo y marrón', pais: 'Caribe, Pacífico, Atlántico', curiosidades: ['Cambian de concha cuando crecen', 'Hacen fila por tamaño para intercambiar conchas', 'Pueden vivir hasta 30 años'],
        creadoPorUsuario: false, calificacion: 4
    },

    // === MOLUSCOS ===
    {
        id: 'pulpo', nombre: 'Pulpo', categoriaId: 'moluscos', subcategoria: 'Pulpos', emoji: '🐙',
        imagen: '', descripcion: 'El pulpo es uno de los animales más inteligentes del océano.',
        habitat: 'Fondo del océano, arrecifes', comida: 'Cangrejos, almejas, peces', peso: '5 kg', tamaño: '60 cm',
        color: 'Variable (puede cambiar)', pais: 'Todos los océanos', curiosidades: ['Tiene 3 corazones y sangre azul', 'Puede cambiar de color y textura en segundos', 'Cada tentáculo tiene su propia "mente"'],
        creadoPorUsuario: false, calificacion: 5
    },

    // === MEDUSAS ===
    {
        id: 'medusa-luna', nombre: 'Medusa Luna', categoriaId: 'medusas', subcategoria: 'Medusas de mar', emoji: '🪼',
        imagen: '', descripcion: 'La medusa luna es translúcida y se mueve elegantemente por el océano.',
        habitat: 'Océanos de todo el mundo', comida: 'Plancton, huevos de pez', peso: '200 g', tamaño: '40 cm de diámetro',
        color: 'Transparente con tonos azules', pais: 'Todos los océanos', curiosidades: ['No tienen cerebro, corazón ni sangre', 'Son 95% agua', 'Existen desde antes que los dinosaurios'],
        creadoPorUsuario: false, calificacion: 4
    },
];


// ==========================================
// ALMACENAMIENTO (localStorage)
// ==========================================

const Store = {
    _get(key, fallback) {
        try {
            const data = localStorage.getItem('ea_' + key);
            return data ? JSON.parse(data) : fallback;
        } catch { return fallback; }
    },
    _set(key, value) {
        localStorage.setItem('ea_' + key, JSON.stringify(value));
    },

    getCategorias() { return this._get('categorias', null) || CATEGORIAS_SEED; },
    getAnimales() { return this._get('animales', null) || ANIMALES_SEED; },
    getFavoritos() { return this._get('favoritos', []); },
    getProgreso() { return this._get('progreso', { explorados: [], creados: 0 }); },

    saveCategorias(c) { this._set('categorias', c); },
    saveAnimales(a) { this._set('animales', a); },
    saveFavoritos(f) { this._set('favoritos', f); },
    saveProgreso(p) { this._set('progreso', p); },

    init() {
        if (!localStorage.getItem('ea_categorias')) this.saveCategorias(CATEGORIAS_SEED);
        if (!localStorage.getItem('ea_animales')) this.saveAnimales(ANIMALES_SEED);
    },

    addAnimal(animal) {
        const animales = this.getAnimales();
        animales.push(animal);
        this.saveAnimales(animales);
        const progreso = this.getProgreso();
        progreso.creados = (progreso.creados || 0) + 1;
        this.saveProgreso(progreso);
    },

    toggleFavorito(animalId) {
        let favs = this.getFavoritos();
        if (favs.includes(animalId)) {
            favs = favs.filter(id => id !== animalId);
        } else {
            favs.push(animalId);
        }
        this.saveFavoritos(favs);
        return favs.includes(animalId);
    },

    isFavorito(animalId) {
        return this.getFavoritos().includes(animalId);
    },

    marcarExplorado(animalId) {
        const progreso = this.getProgreso();
        if (!progreso.explorados.includes(animalId)) {
            progreso.explorados.push(animalId);
            this.saveProgreso(progreso);
        }
    },

    setCalificacion(animalId, rating) {
        const animales = this.getAnimales();
        const animal = animales.find(a => a.id === animalId);
        if (animal) {
            animal.calificacion = rating;
            this.saveAnimales(animales);
        }
    },

    getAnimalById(id) {
        return this.getAnimales().find(a => a.id === id);
    },

    getCategoriaById(id) {
        return this.getCategorias().find(c => c.id === id);
    },

    getAnimalesPorCategoria(catId) {
        return this.getAnimales().filter(a => a.categoriaId === catId);
    },

    updateAnimal(id, updates) {
        const animales = this.getAnimales();
        const idx = animales.findIndex(a => a.id === id);
        if (idx !== -1) {
            animales[idx] = { ...animales[idx], ...updates };
            this.saveAnimales(animales);
            return true;
        }
        return false;
    },

    deleteAnimal(id) {
        let animales = this.getAnimales();
        animales = animales.filter(a => a.id !== id);
        this.saveAnimales(animales);
        // Also remove from favorites
        let favs = this.getFavoritos();
        favs = favs.filter(fId => fId !== id);
        this.saveFavoritos(favs);
        // Remove from progress explored
        const progreso = this.getProgreso();
        progreso.explorados = progreso.explorados.filter(eId => eId !== id);
        this.saveProgreso(progreso);
    }
};


// ==========================================
// NAVEGACIÓN SPA
// ==========================================

let currentScreen = 'home';
let currentCategoryId = null;
let currentAnimalId = null;
let currentSubcategory = 'Todos';
let previousScreen = 'home';

function navigateTo(screen, data) {
    previousScreen = currentScreen;

    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));

    currentScreen = screen;

    switch (screen) {
        case 'home':
            showScreen('screen-home');
            updateHomeProgress();
            break;
        case 'categories':
            showScreen('screen-categories');
            renderCategories();
            break;
        case 'animals':
            currentCategoryId = data;
            currentSubcategory = 'Todos';
            showScreen('screen-animals');
            renderAnimalsList();
            break;
        case 'profile':
            currentAnimalId = data;
            showScreen('screen-profile');
            renderProfile();
            Store.marcarExplorado(data);
            break;
        case 'create':
            showScreen('screen-create');
            initCreateForm();
            break;
        case 'my-animals':
            showScreen('screen-my-animals');
            renderMyAnimals('created');
            break;
        case 'games':
            showScreen('screen-games');
            break;
        default:
            if (screen.startsWith('game-')) {
                showScreen('screen-' + screen);
            }
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showScreen(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('active');
}


// ==========================================
// PANTALLA DE INICIO
// ==========================================

function updateHomeProgress() {
    const progreso = Store.getProgreso();
    const total = Store.getAnimales().length;
    const explorados = progreso.explorados.length;
    const pct = total > 0 ? Math.round((explorados / total) * 100) : 0;

    const fill = document.getElementById('home-progress-fill');
    const text = document.getElementById('home-progress-text');
    if (fill) fill.style.width = pct + '%';
    if (text) text.textContent = `${explorados} de ${total} animales descubiertos (${pct}%)`;
}


// ==========================================
// CATEGORÍAS
// ==========================================

function renderCategories() {
    const categorias = Store.getCategorias();
    const vertebrados = categorias.filter(c => c.tipo === 'vertebrado');
    const invertebrados = categorias.filter(c => c.tipo === 'invertebrado');

    const vGrid = document.getElementById('vertebrate-grid');
    const iGrid = document.getElementById('invertebrate-grid');

    vGrid.innerHTML = vertebrados.map(c => buildCategoryCard(c)).join('');
    iGrid.innerHTML = invertebrados.map(c => buildCategoryCard(c)).join('');
}

function buildCategoryCard(cat) {
    const count = Store.getAnimalesPorCategoria(cat.id).length;
    return `
        <div class="category-card" onclick="navigateTo('animals','${cat.id}')" style="border-color: ${cat.color}20;">
            <div style="position:absolute;top:0;left:0;right:0;height:5px;background:${cat.color};border-radius:20px 20px 0 0;"></div>
            <span class="category-icon">${cat.icono}</span>
            <div class="category-name">${cat.nombre}</div>
            <div class="category-count">${count} animal${count !== 1 ? 'es' : ''}</div>
        </div>`;
}


// ==========================================
// LISTA DE ANIMALES
// ==========================================

function renderAnimalsList() {
    const cat = Store.getCategoriaById(currentCategoryId);
    if (!cat) return;

    document.getElementById('animals-title').textContent = `${cat.icono} ${cat.nombre}`;

    // Subcategory tabs
    const tabsEl = document.getElementById('subcategory-tabs');
    const subs = ['Todos', ...cat.subcategorias];
    tabsEl.innerHTML = subs.map(s =>
        `<button class="subcategory-tab ${s === currentSubcategory ? 'active' : ''}" onclick="filterBySubcategory('${s}')">${s}</button>`
    ).join('');

    renderAnimalsGrid();
}

function filterBySubcategory(sub) {
    currentSubcategory = sub;
    document.querySelectorAll('.subcategory-tab').forEach(t => t.classList.remove('active'));
    event.target.classList.add('active');
    renderAnimalsGrid();
}

function filterAnimals() {
    renderAnimalsGrid();
}

function renderAnimalsGrid() {
    let animales = Store.getAnimalesPorCategoria(currentCategoryId);

    if (currentSubcategory !== 'Todos') {
        animales = animales.filter(a => a.subcategoria === currentSubcategory);
    }

    const search = (document.getElementById('animals-search-input').value || '').toLowerCase();
    if (search) {
        animales = animales.filter(a => a.nombre.toLowerCase().includes(search));
    }

    const grid = document.getElementById('animals-grid');
    const empty = document.getElementById('animals-empty');

    if (animales.length === 0) {
        grid.innerHTML = '';
        empty.style.display = 'block';
    } else {
        empty.style.display = 'none';
        grid.innerHTML = animales.map(a => buildAnimalCard(a)).join('');
    }
}

function buildAnimalCard(animal) {
    const cat = Store.getCategoriaById(animal.categoriaId);
    const isFav = Store.isFavorito(animal.id);
    const imgContent = animal.imagen
        ? `<img src="${animal.imagen}" alt="${animal.nombre}">`
        : `<span style="font-size:4rem;">${animal.emoji || '🐾'}</span>`;

    let badges = '';
    if (animal.creadoPorUsuario) badges += `<span class="animal-card-badge user-badge">✨ Creado</span>`;
    if (isFav) badges += `<span class="animal-card-badge fav-badge">❤️</span>`;

    return `
        <div class="animal-card" onclick="navigateTo('profile','${animal.id}')">
            <div class="animal-card-image" style="background: linear-gradient(135deg, ${cat?.color}22, ${cat?.color}11);">
                ${imgContent}
                ${badges}
            </div>
            <div class="animal-card-body">
                <div class="animal-card-name">${animal.nombre}</div>
                <div class="animal-card-sub">${animal.subcategoria || ''}</div>
            </div>
        </div>`;
}


// ==========================================
// PERFIL DEL ANIMAL
// ==========================================

function renderProfile() {
    const animal = Store.getAnimalById(currentAnimalId);
    if (!animal) return;

    const cat = Store.getCategoriaById(animal.categoriaId);

    // Back button
    const backBtn = document.getElementById('profile-back-btn');
    backBtn.onclick = () => {
        if (previousScreen === 'animals' && currentCategoryId) {
            navigateTo('animals', currentCategoryId);
        } else if (previousScreen === 'my-animals') {
            navigateTo('my-animals');
        } else {
            navigateTo('categories');
        }
    };

    // Title
    document.getElementById('profile-title').textContent = animal.nombre;

    // Image
    const imgArea = document.getElementById('profile-image');
    if (animal.imagen) {
        imgArea.innerHTML = `<img src="${animal.imagen}" alt="${animal.nombre}" style="width:100%;height:100%;object-fit:cover;">`;
    } else {
        imgArea.innerHTML = `<span style="font-size:6rem;">${animal.emoji || '🐾'}</span>`;
    }
    imgArea.parentElement.style.background = `linear-gradient(135deg, ${cat?.color}33, ${cat?.color}11)`;

    // Favorite
    const isFav = Store.isFavorito(animal.id);
    document.getElementById('fav-icon').textContent = isFav ? '❤️' : '🤍';

    // Name
    document.getElementById('profile-name').textContent = animal.nombre;

    // Category badge
    const badge = document.getElementById('profile-category-badge');
    badge.textContent = `${cat?.icono || ''} ${cat?.nombre || ''} — ${animal.subcategoria || ''}`;
    badge.style.background = cat?.color || '#666';

    // Rating
    renderRating(animal.calificacion || 0);

    // Description
    document.getElementById('profile-description').textContent = animal.descripcion || '';

    // Stats
    document.getElementById('stat-habitat').textContent = animal.habitat || '—';
    document.getElementById('stat-food').textContent = animal.comida || '—';
    document.getElementById('stat-weight').textContent = animal.peso || '—';
    document.getElementById('stat-size').textContent = animal.tamaño || '—';
    document.getElementById('stat-color').textContent = animal.color || '—';
    document.getElementById('stat-country').textContent = animal.pais || '—';

    // Curiosities
    const curList = document.getElementById('profile-curiosities-list');
    const curs = animal.curiosidades || [];
    curList.innerHTML = curs.map(c => `<div class="curiosity-item">${c}</div>`).join('');
}

function renderRating(rating) {
    const ratingEl = document.getElementById('profile-rating');
    let html = '';
    for (let i = 1; i <= 5; i++) {
        html += `<span class="star" onclick="setRating(${i})">${i <= rating ? '⭐' : '☆'}</span>`;
    }
    ratingEl.innerHTML = html;
}

function setRating(rating) {
    Store.setCalificacion(currentAnimalId, rating);
    renderRating(rating);
}

function toggleFavorite() {
    const isFav = Store.toggleFavorito(currentAnimalId);
    document.getElementById('fav-icon').textContent = isFav ? '❤️' : '🤍';
    const btn = document.getElementById('fav-btn');
    btn.style.transform = 'scale(1.3)';
    setTimeout(() => btn.style.transform = 'scale(1)', 200);
}


// ==========================================
// CREAR / EDITAR ANIMAL
// ==========================================

let currentFormStep = 1;
let uploadedImage = null;
let editingAnimalId = null; // null = crear, string = editar

function initCreateForm() {
    currentFormStep = 1;
    uploadedImage = null;
    editingAnimalId = null;
    document.getElementById('create-form').reset();
    document.getElementById('image-preview').style.display = 'none';
    document.getElementById('image-upload-area').style.display = 'block';

    // Update UI for create mode
    document.getElementById('create-title').textContent = '✨ Crear Nuevo Animal';
    document.getElementById('submit-btn').textContent = '🎉 ¡Crear Animal!';
    document.getElementById('create-back-btn').textContent = '← Inicio';

    // Populate category dropdown
    const select = document.getElementById('animal-category');
    const categorias = Store.getCategorias();
    select.innerHTML = '<option value="">Selecciona una categoría...</option>' +
        categorias.map(c => `<option value="${c.id}">${c.icono} ${c.nombre}</option>`).join('');

    showFormStep(1);
}

function editAnimal() {
    const animal = Store.getAnimalById(currentAnimalId);
    if (!animal) return;

    // Set edit mode FIRST
    editingAnimalId = animal.id;

    // Manually show the create screen without going through navigateTo
    // (navigateTo calls initCreateForm which resets editingAnimalId)
    previousScreen = currentScreen;
    currentScreen = 'create';
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    showScreen('screen-create');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Reset form and set up for edit mode
    currentFormStep = 1;
    document.getElementById('create-form').reset();
    document.getElementById('image-preview').style.display = 'none';
    document.getElementById('image-upload-area').style.display = 'block';
    uploadedImage = null;

    // Override title and button for edit mode
    document.getElementById('create-title').textContent = '✏️ Editar Animal';
    document.getElementById('submit-btn').textContent = '💾 Guardar Cambios';
    document.getElementById('create-back-btn').textContent = '← Cancelar';

    // Populate category dropdown first
    const select = document.getElementById('animal-category');
    const categorias = Store.getCategorias();
    select.innerHTML = '<option value="">Selecciona una categoría...</option>' +
        categorias.map(c => `<option value="${c.id}">${c.icono} ${c.nombre}</option>`).join('');

    // Set category and trigger subcategory update
    select.value = animal.categoriaId;
    updateSubcategories();

    // Set subcategory after a brief delay to let options load
    setTimeout(() => {
        document.getElementById('animal-subcategory').value = animal.subcategoria || '';
    }, 50);

    // Populate all fields
    document.getElementById('animal-name').value = animal.nombre || '';
    document.getElementById('animal-description').value = animal.descripcion || '';
    document.getElementById('animal-habitat').value = animal.habitat || '';
    document.getElementById('animal-food').value = animal.comida || '';
    document.getElementById('animal-weight').value = animal.peso || '';
    document.getElementById('animal-size').value = animal.tamaño || '';
    document.getElementById('animal-color').value = animal.color || '';
    document.getElementById('animal-country').value = animal.pais || '';
    document.getElementById('animal-curiosities').value = (animal.curiosidades || []).join('\n');

    // Handle image
    if (animal.imagen) {
        uploadedImage = animal.imagen;
        document.getElementById('preview-img').src = animal.imagen;
        document.getElementById('image-preview').style.display = 'block';
        document.getElementById('image-upload-area').style.display = 'none';
    }

    showFormStep(1);
}

function deleteAnimal() {
    const animal = Store.getAnimalById(currentAnimalId);
    if (!animal) return;

    if (confirm(`¿Estás seguro de que quieres eliminar a "${animal.nombre}"?`)) {
        const catId = animal.categoriaId;
        Store.deleteAnimal(animal.id);
        showModal('Animal Eliminado 🗑️', `"${animal.nombre}" ha sido eliminado de la colección.`);
        // Navigate back to the category list or home
        if (catId) {
            navigateTo('animals', catId);
        } else {
            navigateTo('home');
        }
    }
}

function cancelCreateEdit() {
    if (editingAnimalId) {
        // If editing, go back to the animal profile
        const id = editingAnimalId;
        editingAnimalId = null;
        navigateTo('profile', id);
    } else {
        navigateTo('home');
    }
}

function updateSubcategories() {
    const catId = document.getElementById('animal-category').value;
    const cat = Store.getCategoriaById(catId);
    const subSelect = document.getElementById('animal-subcategory');

    if (cat) {
        subSelect.innerHTML = '<option value="">Selecciona una subcategoría...</option>' +
            cat.subcategorias.map(s => `<option value="${s}">${s}</option>`).join('');
    } else {
        subSelect.innerHTML = '<option value="">Selecciona una subcategoría...</option>';
    }
}

function goToStep(step) {
    // Validate step 1
    if (step > 1 && currentFormStep === 1) {
        const name = document.getElementById('animal-name').value.trim();
        const cat = document.getElementById('animal-category').value;
        if (!name || !cat) {
            shakeElement(document.getElementById('step-1'));
            return;
        }
    }
    showFormStep(step);
}

function showFormStep(step) {
    currentFormStep = step;
    document.querySelectorAll('.form-step').forEach(s => s.classList.remove('active'));
    const el = document.getElementById('step-' + step);
    if (el) el.classList.add('active');
}

function previewImage(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (e) {
        uploadedImage = e.target.result;
        document.getElementById('preview-img').src = uploadedImage;
        document.getElementById('image-preview').style.display = 'block';
        document.getElementById('image-upload-area').style.display = 'none';
    };
    reader.readAsDataURL(file);
}

function removeImage() {
    uploadedImage = null;
    document.getElementById('image-preview').style.display = 'none';
    document.getElementById('image-upload-area').style.display = 'block';
    document.getElementById('animal-image-input').value = '';
}

function createAnimal(event) {
    event.preventDefault();

    const nombre = document.getElementById('animal-name').value.trim();
    const categoriaId = document.getElementById('animal-category').value;
    const subcategoria = document.getElementById('animal-subcategory').value || '';
    const descripcion = document.getElementById('animal-description').value.trim();
    const habitat = document.getElementById('animal-habitat').value.trim();
    const comida = document.getElementById('animal-food').value.trim();
    const peso = document.getElementById('animal-weight').value.trim();
    const tamaño = document.getElementById('animal-size').value.trim();
    const color = document.getElementById('animal-color').value.trim();
    const pais = document.getElementById('animal-country').value.trim();
    const curiosidades = document.getElementById('animal-curiosities').value.trim()
        .split('\n').filter(c => c.trim());

    if (editingAnimalId) {
        // ---- MODO EDITAR ----
        const updates = {
            nombre, categoriaId, subcategoria,
            imagen: uploadedImage || '',
            descripcion, habitat, comida, peso, tamaño, color, pais, curiosidades
        };
        Store.updateAnimal(editingAnimalId, updates);
        showModal('¡Animal Actualizado! ✏️', `"${nombre}" ha sido actualizado correctamente.`);
        const editedId = editingAnimalId;
        editingAnimalId = null;
        navigateTo('profile', editedId);
    } else {
        // ---- MODO CREAR ----
        const emojis = ['🐾', '🐻', '🦊', '🐰', '🐼', '🐨', '🐯', '🦄', '🐲', '🦕'];
        const animal = {
            id: 'user_' + Date.now(),
            nombre, categoriaId, subcategoria,
            emoji: emojis[Math.floor(Math.random() * emojis.length)],
            imagen: uploadedImage || '',
            descripcion, habitat, comida, peso, tamaño, color, pais, curiosidades,
            creadoPorUsuario: true,
            calificacion: 0
        };
        Store.addAnimal(animal);
        showModal('¡Animal Creado! 🎉', `"${animal.nombre}" ha sido agregado a tu colección.`);
        initCreateForm();
    }
}

function shakeElement(el) {
    el.style.animation = 'shake .4s ease';
    setTimeout(() => el.style.animation = '', 400);
}


// ==========================================
// MIS ANIMALES
// ==========================================

let myAnimalsTab = 'created';

function showMyTab(tab) {
    myAnimalsTab = tab;
    document.querySelectorAll('.my-animals-tabs .tab-btn').forEach(t => t.classList.remove('active'));
    document.getElementById('tab-' + tab).classList.add('active');
    renderMyAnimals(tab);
}

function renderMyAnimals(tab) {
    const grid = document.getElementById('my-animals-grid');
    const empty = document.getElementById('my-animals-empty');
    let animales;

    if (tab === 'created') {
        animales = Store.getAnimales().filter(a => a.creadoPorUsuario);
    } else {
        const favs = Store.getFavoritos();
        animales = Store.getAnimales().filter(a => favs.includes(a.id));
    }

    if (animales.length === 0) {
        grid.innerHTML = '';
        empty.style.display = 'block';
    } else {
        empty.style.display = 'none';
        grid.innerHTML = animales.map(a => buildAnimalCard(a)).join('');
    }
}


// ==========================================
// MODAL
// ==========================================

function showModal(title, message) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-message').textContent = message;
    document.getElementById('success-modal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('success-modal').style.display = 'none';
}


// ==========================================
// JUEGOS
// ==========================================

// ---- JUEGO: CLASIFICAR ----
let classifyData = [];
let classifyIndex = 0;
let classifyScore = 0;
const CLASSIFY_ROUNDS = 8;

function startGame(game) {
    if (game === 'classify') {
        initClassifyGame();
        navigateTo('game-classify');
    } else if (game === 'guess') {
        initGuessGame();
        navigateTo('game-guess');
    } else if (game === 'complete') {
        initCompleteGame();
        navigateTo('game-complete');
    }
}

function initClassifyGame() {
    const animals = Store.getAnimales().filter(a => !a.creadoPorUsuario);
    classifyData = shuffleArray(animals).slice(0, CLASSIFY_ROUNDS);
    classifyIndex = 0;
    classifyScore = 0;
    document.getElementById('classify-score').textContent = '0';
    document.getElementById('classify-total').textContent = classifyData.length.toString();
    document.getElementById('classify-result').style.display = 'none';
    document.getElementById('classify-next').style.display = 'none';
    showClassifyRound();
}

function showClassifyRound() {
    if (classifyIndex >= classifyData.length) {
        showClassifyResult();
        return;
    }
    const animal = classifyData[classifyIndex];
    document.getElementById('classify-emoji').textContent = animal.emoji || '🐾';
    document.getElementById('classify-name').textContent = animal.nombre;
    document.getElementById('classify-feedback').textContent = '';
    document.getElementById('classify-feedback').className = 'game-feedback';
    document.getElementById('classify-next').style.display = 'none';
    document.getElementById('classify-current').style.display = 'inline-flex';

    const correctCat = Store.getCategoriaById(animal.categoriaId);
    const categorias = Store.getCategorias();
    let options = [correctCat];
    const others = shuffleArray(categorias.filter(c => c.id !== animal.categoriaId)).slice(0, 3);
    options = shuffleArray([...options, ...others]);

    const optionsEl = document.getElementById('classify-options');
    optionsEl.innerHTML = options.map(c =>
        `<button class="classify-option" data-cat="${c.id}" onclick="checkClassify('${c.id}')">${c.icono} ${c.nombre}</button>`
    ).join('');
    optionsEl.style.pointerEvents = 'auto';
}

function checkClassify(selectedId) {
    const animal = classifyData[classifyIndex];
    const correct = animal.categoriaId === selectedId;

    document.querySelectorAll('.classify-option').forEach(btn => {
        if (btn.dataset.cat === animal.categoriaId) btn.classList.add('correct');
        else if (btn.dataset.cat === selectedId && !correct) btn.classList.add('wrong');
    });

    const feedbackEl = document.getElementById('classify-feedback');
    if (correct) {
        classifyScore++;
        feedbackEl.textContent = '¡Correcto! 🎉';
        feedbackEl.className = 'game-feedback correct';
    } else {
        feedbackEl.textContent = `Incorrecto 😅 Era: ${Store.getCategoriaById(animal.categoriaId)?.nombre}`;
        feedbackEl.className = 'game-feedback wrong';
    }

    document.getElementById('classify-score').textContent = classifyScore.toString();
    document.getElementById('classify-options').style.pointerEvents = 'none';
    document.getElementById('classify-next').style.display = 'inline-flex';
}

function nextClassifyRound() {
    classifyIndex++;
    showClassifyRound();
}

function showClassifyResult() {
    document.getElementById('classify-current').style.display = 'none';
    document.getElementById('classify-options').innerHTML = '';
    document.getElementById('classify-feedback').textContent = '';
    document.getElementById('classify-next').style.display = 'none';
    document.querySelector('#screen-game-classify .game-instruction').style.display = 'none';

    const pct = Math.round((classifyScore / classifyData.length) * 100);
    let msg = '';
    if (pct === 100) msg = `¡Perfecto! 🌟 ${classifyScore}/${classifyData.length} ¡Eres un experto en animales!`;
    else if (pct >= 70) msg = `¡Muy bien! 😊 ${classifyScore}/${classifyData.length} ¡Casi perfecto!`;
    else if (pct >= 40) msg = `¡Bien hecho! 👍 ${classifyScore}/${classifyData.length} ¡Sigue practicando!`;
    else msg = `${classifyScore}/${classifyData.length} ¡No te rindas, practica más! 💪`;

    document.getElementById('classify-result-text').textContent = msg;
    document.getElementById('classify-result').style.display = 'block';
}


// ---- JUEGO: ADIVINAR ----
let guessData = [];
let guessIndex = 0;
let guessScore = 0;
let guessClueIndex = 0;
const GUESS_ROUNDS = 6;

function initGuessGame() {
    const animals = Store.getAnimales().filter(a => !a.creadoPorUsuario && a.curiosidades && a.curiosidades.length > 0);
    guessData = shuffleArray(animals).slice(0, GUESS_ROUNDS);
    guessIndex = 0;
    guessScore = 0;
    document.getElementById('guess-score').textContent = '0';
    document.getElementById('guess-total').textContent = guessData.length.toString();
    document.getElementById('guess-result').style.display = 'none';
    document.getElementById('guess-next').style.display = 'none';
    showGuessRound();
}

function showGuessRound() {
    if (guessIndex >= guessData.length) {
        showGuessResult();
        return;
    }
    const animal = guessData[guessIndex];
    guessClueIndex = 0;

    document.getElementById('guess-feedback').textContent = '';
    document.getElementById('guess-feedback').className = 'game-feedback';
    document.getElementById('guess-next').style.display = 'none';
    document.getElementById('guess-more-btn').style.display = 'inline-flex';

    // Build clues
    const clues = [];
    if (animal.habitat) clues.push(`Vivo en: ${animal.habitat}`);
    if (animal.comida) clues.push(`Como: ${animal.comida}`);
    if (animal.color) clues.push(`Mi color es: ${animal.color}`);
    if (animal.pais) clues.push(`Me encuentras en: ${animal.pais}`);
    if (animal.curiosidades?.length) clues.push(animal.curiosidades[0]);
    animal._clues = clues;

    // Show first clue
    const cluesEl = document.getElementById('guess-clues');
    cluesEl.innerHTML = `<div class="guess-clue">${clues[0]}</div>`;
    guessClueIndex = 1;

    if (clues.length <= 1) document.getElementById('guess-more-btn').style.display = 'none';

    // Options
    const allAnimals = Store.getAnimales().filter(a => !a.creadoPorUsuario);
    let options = [animal];
    const others = shuffleArray(allAnimals.filter(a => a.id !== animal.id)).slice(0, 3);
    options = shuffleArray([...options, ...others]);

    const optionsEl = document.getElementById('guess-options');
    optionsEl.innerHTML = options.map(a =>
        `<button class="guess-option" data-id="${a.id}" onclick="checkGuess('${a.id}')">${a.emoji || '🐾'} ${a.nombre}</button>`
    ).join('');
    optionsEl.style.pointerEvents = 'auto';
}

function revealClue() {
    const animal = guessData[guessIndex];
    if (guessClueIndex < animal._clues.length) {
        const cluesEl = document.getElementById('guess-clues');
        cluesEl.innerHTML += `<div class="guess-clue">${animal._clues[guessClueIndex]}</div>`;
        guessClueIndex++;
        if (guessClueIndex >= animal._clues.length) {
            document.getElementById('guess-more-btn').style.display = 'none';
        }
    }
}

function checkGuess(selectedId) {
    const animal = guessData[guessIndex];
    const correct = animal.id === selectedId;

    document.querySelectorAll('.guess-option').forEach(btn => {
        if (btn.dataset.id === animal.id) btn.classList.add('correct');
        else if (btn.dataset.id === selectedId && !correct) btn.classList.add('wrong');
    });

    const feedbackEl = document.getElementById('guess-feedback');
    if (correct) {
        guessScore++;
        feedbackEl.textContent = `¡Sí! Es ${animal.nombre} ${animal.emoji || ''} 🎉`;
        feedbackEl.className = 'game-feedback correct';
    } else {
        feedbackEl.textContent = `No 😅 Era: ${animal.nombre} ${animal.emoji || ''}`;
        feedbackEl.className = 'game-feedback wrong';
    }

    document.getElementById('guess-score').textContent = guessScore.toString();
    document.getElementById('guess-options').style.pointerEvents = 'none';
    document.getElementById('guess-more-btn').style.display = 'none';
    document.getElementById('guess-next').style.display = 'inline-flex';
}

function nextGuessRound() {
    guessIndex++;
    showGuessRound();
}

function showGuessResult() {
    document.getElementById('guess-clues').innerHTML = '';
    document.getElementById('guess-options').innerHTML = '';
    document.getElementById('guess-feedback').textContent = '';
    document.getElementById('guess-next').style.display = 'none';
    document.getElementById('guess-more-btn').style.display = 'none';

    const pct = Math.round((guessScore / guessData.length) * 100);
    let msg = '';
    if (pct === 100) msg = `¡Perfecto! 🌟 ${guessScore}/${guessData.length} ¡Conoces a todos los animales!`;
    else if (pct >= 70) msg = `¡Muy bien! 😊 ${guessScore}/${guessData.length} ¡Gran conocimiento animal!`;
    else if (pct >= 40) msg = `¡Bien! 👍 ${guessScore}/${guessData.length} ¡Explora más animales!`;
    else msg = `${guessScore}/${guessData.length} ¡Sigue explorando para aprender más! 💪`;

    document.getElementById('guess-result-text').textContent = msg;
    document.getElementById('guess-result').style.display = 'block';
}


// ---- JUEGO: COMPLETAR FICHA ----
let completeData = [];
let completeIndex = 0;
let completeScore = 0;
let completeCurrentAnimal = null;
let completeHiddenFields = [];
const COMPLETE_ROUNDS = 5;

function initCompleteGame() {
    const animals = Store.getAnimales().filter(a => !a.creadoPorUsuario && a.habitat && a.comida);
    completeData = shuffleArray(animals).slice(0, COMPLETE_ROUNDS);
    completeIndex = 0;
    completeScore = 0;
    document.getElementById('complete-score').textContent = '0';
    document.getElementById('complete-total').textContent = completeData.length.toString();
    document.getElementById('complete-result').style.display = 'none';
    document.getElementById('complete-next').style.display = 'none';
    document.getElementById('complete-check').style.display = 'inline-flex';
    showCompleteRound();
}

function showCompleteRound() {
    if (completeIndex >= completeData.length) {
        showCompleteResult();
        return;
    }

    const animal = completeData[completeIndex];
    completeCurrentAnimal = animal;
    document.getElementById('complete-feedback').textContent = '';
    document.getElementById('complete-feedback').className = 'game-feedback';
    document.getElementById('complete-next').style.display = 'none';
    document.getElementById('complete-check').style.display = 'inline-flex';

    const fields = [
        { key: 'habitat', label: '🌍 Hábitat', value: animal.habitat },
        { key: 'comida', label: '🍽️ Comida', value: animal.comida },
        { key: 'color', label: '🎨 Color', value: animal.color },
        { key: 'pais', label: '📍 País', value: animal.pais },
    ].filter(f => f.value);

    // Hide 2 random fields
    const shuffled = shuffleArray([...fields]);
    completeHiddenFields = shuffled.slice(0, 2);
    const shownFields = fields.filter(f => !completeHiddenFields.find(h => h.key === f.key));

    const card = document.getElementById('complete-card');
    card.innerHTML = `
        <h3>${animal.emoji || '🐾'} ${animal.nombre}</h3>
        ${fields.map(f => {
        const isHidden = completeHiddenFields.find(h => h.key === f.key);
        if (isHidden) {
            return `<div class="complete-field">
                    <label>${f.label}</label>
                    <input type="text" id="complete-${f.key}" placeholder="¿Cuál es?" autocomplete="off">
                </div>`;
        } else {
            return `<div class="complete-field">
                    <label>${f.label}</label>
                    <span class="given">${f.value}</span>
                </div>`;
        }
    }).join('')}
    `;
}

function checkComplete() {
    let allCorrect = true;

    completeHiddenFields.forEach(f => {
        const input = document.getElementById('complete-' + f.key);
        if (!input) return;
        const answer = input.value.trim().toLowerCase();
        const correct = f.value.toLowerCase();

        if (correct.includes(answer) && answer.length >= 3) {
            input.classList.add('correct');
            input.classList.remove('wrong');
        } else {
            input.classList.add('wrong');
            input.classList.remove('correct');
            input.value = f.value;
            allCorrect = false;
        }
        input.disabled = true;
    });

    const feedbackEl = document.getElementById('complete-feedback');
    if (allCorrect) {
        completeScore++;
        feedbackEl.textContent = '¡Perfecto! ¡Conoces bien este animal! 🎉';
        feedbackEl.className = 'game-feedback correct';
    } else {
        feedbackEl.textContent = '¡Casi! Revisa las respuestas correctas 📖';
        feedbackEl.className = 'game-feedback wrong';
    }

    document.getElementById('complete-score').textContent = completeScore.toString();
    document.getElementById('complete-check').style.display = 'none';
    document.getElementById('complete-next').style.display = 'inline-flex';
}

function nextCompleteRound() {
    completeIndex++;
    showCompleteRound();
}

function showCompleteResult() {
    document.getElementById('complete-card').innerHTML = '';
    document.getElementById('complete-feedback').textContent = '';
    document.getElementById('complete-next').style.display = 'none';
    document.getElementById('complete-check').style.display = 'none';

    const pct = Math.round((completeScore / completeData.length) * 100);
    let msg = '';
    if (pct === 100) msg = `¡Perfecto! 🌟 ${completeScore}/${completeData.length} ¡Eres un enciclopedista animal!`;
    else if (pct >= 60) msg = `¡Muy bien! 😊 ${completeScore}/${completeData.length} ¡Gran memoria!`;
    else msg = `${completeScore}/${completeData.length} ¡Sigue explorando animales para aprender más! 💪`;

    document.getElementById('complete-result-text').textContent = msg;
    document.getElementById('complete-result').style.display = 'block';
}


// ==========================================
// UTILIDADES
// ==========================================

function shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}


// ==========================================
// INICIALIZACIÓN
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    Store.init();
    updateHomeProgress();
});
