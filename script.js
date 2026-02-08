// Soluciones de los ejercicios
const solutions = {
    1: {
        answer: `fields.Many2one('res.partner', string='Cliente', required=True)`,
        keywords: ['Many2one', 'res.partner', 'required=True', 'required = True'],
        explanation: 'Many2one crea una relación muchos-a-uno con res.partner'
    },
    2: {
        answer: `fields.One2many('biblioteca.libro', 'autor_id', string='Libros')`,
        keywords: ['One2many', 'biblioteca.libro', 'autor_id'],
        explanation: 'One2many necesita el modelo y el campo inverso (autor_id)'
    },
    3: {
        answer: `fields.Many2many('biblioteca.categoria', string='Categorías')`,
        keywords: ['Many2many', 'biblioteca.categoria'],
        explanation: 'Many2many crea relación muchos-a-muchos'
    },
    4: {
        answer: `fields.Many2one('mi.pedido', string='Pedido', ondelete='cascade')`,
        keywords: ['Many2one', 'mi.pedido', 'cascade'],
        explanation: 'ondelete=cascade borra las líneas si se borra el pedido'
    },
    5: {
        answer: `@api.depends('cantidad', 'precio_unitario')
    def _compute_total(self):
        for record in self:
            record.total = record.cantidad * record.precio_unitario`,
        keywords: ['@api.depends', 'cantidad', 'precio_unitario', 'record.cantidad', 'record.precio_unitario', '*'],
        explanation: '@api.depends indica de qué campos depende el cálculo'
    },
    6: {
        answer: `@api.depends('linea_ids.total')
    def _compute_total_pedido(self):
        for record in self:
            record.total_pedido = sum(record.linea_ids.mapped('total'))`,
        keywords: ['@api.depends', 'linea_ids.total', 'sum', 'mapped'],
        alternativeKeywords: ['linea_ids', 'total', 'for', 'line'],
        explanation: 'Para sumar campos de One2many usa sum() y mapped()'
    },
    7: {
        answer: `nombre_completo = fields.Char('Nombre Completo', compute='_compute_nombre_completo', store=True)
    
    @api.depends('nombre', 'apellido')
    def _compute_nombre_completo(self):
        for record in self:
            record.nombre_completo = f"{record.nombre} {record.apellido}"`,
        keywords: ['store=True', 'store = True', '@api.depends', 'nombre', 'apellido'],
        explanation: 'store=True guarda el valor en la base de datos'
    },
    8: {
        answer: `@api.constrains('precio')
    def _check_precio(self):
        for record in self:
            if record.precio < 0:
                raise ValidationError('El precio no puede ser negativo')`,
        keywords: ['@api.constrains', 'precio', 'record.precio', '< 0', '<0', 'ValidationError'],
        explanation: '@api.constrains valida cuando se guarda el registro'
    },
    9: {
        answer: `('codigo_unique', 'UNIQUE(codigo)', 'El código debe ser único')`,
        keywords: ['UNIQUE', 'codigo', 'unique'],
        explanation: 'UNIQUE asegura que no haya valores duplicados'
    },
    10: {
        answer: `('stock_positive', 'CHECK(stock >= 0)', 'El stock no puede ser negativo')`,
        keywords: ['CHECK', 'stock', '>= 0', '>=0'],
        explanation: 'CHECK valida una condición a nivel de base de datos'
    },
    11: {
        answer: `<field name="name"/>
<field name="codigo"/>
<field name="precio"/>`,
        keywords: ['<field', 'name="name"', 'name="codigo"', 'name="precio"'],
        explanation: 'Cada campo se declara con <field name="..."/>'
    },
    12: {
        answer: `<group string="Información">
    <field name="name"/>
    <field name="codigo"/>
</group>
<group string="Datos">
    <field name="precio"/>
    <field name="stock"/>
</group>`,
        keywords: ['<group', 'string="Información"', 'string="Datos"', 'Informacion', 'name="name"', 'name="precio"'],
        explanation: 'Los grupos organizan los campos en columnas'
    },
    13: {
        answer: `<field name="name"/>
<field name="codigo"/>
<field name="precio"/>
<field name="stock"/>`,
        keywords: ['<field', 'name="name"', 'name="codigo"', 'name="precio"', 'name="stock"'],
        explanation: 'La vista tree muestra campos como columnas de tabla'
    },
    14: {
        answer: `<strong><field name="name"/></strong>
<div><field name="responsable_id"/></div>`,
        keywords: ['<strong>', '<field', 'name="name"', 'responsable_id', '</strong>'],
        explanation: 'En kanban usamos HTML para formatear la tarjeta'
    },
    15: {
        answer: `default_group_by="estado"`,
        keywords: ['default_group_by', 'estado'],
        explanation: 'default_group_by agrupa las tarjetas automáticamente'
    },
    16: {
        answer: `date_start="fecha_inicio" date_stop="fecha_fin"`,
        keywords: ['date_start', 'fecha_inicio', 'date_stop', 'fecha_fin'],
        explanation: 'date_start y date_stop definen el rango del evento'
    },
    17: {
        answer: `color="tipo_id"`,
        keywords: ['color', 'tipo_id'],
        explanation: 'El atributo color colorea los eventos por campo'
    },
    18: {
        answer: `access_producto_user,mi.producto.user,model_mi_producto,base.group_user,1,1,1,0`,
        keywords: ['model_mi_producto', 'base.group_user', '1,1,1,0'],
        explanation: 'El model_id se forma con model_ + nombre_modelo con guiones bajos'
    },
    19: {
        answer: `access_libro_admin,biblioteca.libro.admin,model_biblioteca_libro,base.group_system,1,1,1,1`,
        keywords: ['model_biblioteca_libro', 'base.group_system', '1,1,1,1'],
        explanation: 'group_system es el grupo de administradores'
    },
    20: {
        answer: `'name': 'Mi Biblioteca',
    'version': '1.0',
    'depends': ['base'],
    'data': [
        'security/ir.model.access.csv',
        'views/libro_views.xml',
    ],`,
        keywords: ['Mi Biblioteca', "['base']", '[\'base\']', 'security/ir.model.access.csv', 'views/'],
        explanation: 'El manifest define metadata y archivos a cargar'
    }
};

// Estado de la aplicación
let state = {
    correct: new Set(),
    incorrect: new Set(),
    pending: new Set([1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20])
};

// Cargar estado guardado
function loadState() {
    const saved = localStorage.getItem('odooExerciseState');
    if (saved) {
        const parsed = JSON.parse(saved);
        state.correct = new Set(parsed.correct || []);
        state.incorrect = new Set(parsed.incorrect || []);
        state.pending = new Set(parsed.pending || [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20]);
        
        // Restaurar UI
        state.correct.forEach(id => {
            const exercise = document.querySelector(`[data-id="${id}"]`);
            if (exercise) {
                exercise.classList.add('completed');
                const resultArea = exercise.querySelector('.result-area');
                resultArea.classList.add('correct');
                resultArea.querySelector('.result-header').innerHTML = '✅ ¡Correcto!';
            }
        });
        
        state.incorrect.forEach(id => {
            const exercise = document.querySelector(`[data-id="${id}"]`);
            if (exercise) {
                const resultArea = exercise.querySelector('.result-area');
                resultArea.classList.add('incorrect');
            }
        });
    }
    updateStats();
}

// Guardar estado
function saveState() {
    localStorage.setItem('odooExerciseState', JSON.stringify({
        correct: Array.from(state.correct),
        incorrect: Array.from(state.incorrect),
        pending: Array.from(state.pending)
    }));
}

// Normalizar texto para comparación
function normalize(text) {
    return text
        .toLowerCase()
        .replace(/\s+/g, ' ')
        .replace(/['"]/g, '"')
        .replace(/\s*=\s*/g, '=')
        .trim();
}

// Comprobar respuesta
function checkAnswer(exerciseId, userAnswer) {
    const solution = solutions[exerciseId];
    if (!solution) return false;
    
    const normalizedUser = normalize(userAnswer);
    
    // Verificar palabras clave
    let matchedKeywords = 0;
    for (const keyword of solution.keywords) {
        if (normalizedUser.includes(normalize(keyword))) {
            matchedKeywords++;
        }
    }
    
    // Necesita al menos 60% de keywords
    const threshold = Math.ceil(solution.keywords.length * 0.6);
    return matchedKeywords >= threshold;
}

// Actualizar estadísticas
function updateStats() {
    document.getElementById('correctCount').textContent = state.correct.size;
    document.getElementById('incorrectCount').textContent = state.incorrect.size;
    document.getElementById('pendingCount').textContent = state.pending.size;
    
    // Actualizar barra de progreso
    const total = 20;
    const completed = state.correct.size;
    const percentage = (completed / total) * 100;
    const progressFill = document.getElementById('progressFill');
    progressFill.style.width = `${percentage}%`;
    progressFill.textContent = `${completed}/${total}`;
}

// Manejar comprobación de ejercicio
function handleCheck(exerciseElement) {
    const id = parseInt(exerciseElement.dataset.id);
    const userAnswer = exerciseElement.querySelector('.answer-input').value;
    const resultArea = exerciseElement.querySelector('.result-area');
    const solutionPre = resultArea.querySelector('.solution-code pre');
    const resultHeader = resultArea.querySelector('.result-header');
    const resultMessage = resultArea.querySelector('.result-message');
    
    if (!userAnswer.trim()) {
        alert('Por favor, escribe tu respuesta antes de comprobar.');
        return;
    }
    
    const isCorrect = checkAnswer(id, userAnswer);
    const solution = solutions[id];
    
    // Limpiar clases previas
    resultArea.classList.remove('correct', 'incorrect');
    
    if (isCorrect) {
        resultArea.classList.add('correct');
        resultHeader.innerHTML = '✅ ¡Correcto!';
        resultMessage.textContent = solution.explanation;
        exerciseElement.classList.add('completed');
        
        state.correct.add(id);
        state.incorrect.delete(id);
        state.pending.delete(id);
    } else {
        resultArea.classList.add('incorrect');
        resultHeader.innerHTML = '❌ Incorrecto';
        resultMessage.textContent = 'Revisa tu respuesta. ' + solution.explanation;
        
        state.incorrect.add(id);
        state.pending.delete(id);
    }
    
    solutionPre.textContent = solution.answer;
    saveState();
    updateStats();
}

// Mostrar solución
function handleShowSolution(exerciseElement) {
    const id = parseInt(exerciseElement.dataset.id);
    const resultArea = exerciseElement.querySelector('.result-area');
    const solutionPre = resultArea.querySelector('.solution-code pre');
    const resultHeader = resultArea.querySelector('.result-header');
    const resultMessage = resultArea.querySelector('.result-message');
    const solution = solutions[id];
    
    resultArea.classList.remove('correct', 'incorrect');
    resultArea.classList.add('incorrect');
    resultArea.style.display = 'block';
    resultHeader.innerHTML = '📖 Solución:';
    resultMessage.textContent = solution.explanation;
    solutionPre.textContent = solution.answer;
}

// Filtrar ejercicios
function filterExercises(category) {
    const exercises = document.querySelectorAll('.exercise');
    exercises.forEach(ex => {
        if (category === 'all' || ex.dataset.category === category) {
            ex.style.display = 'block';
        } else {
            ex.style.display = 'none';
        }
    });
}

// Reiniciar todo
function resetAll() {
    if (confirm('¿Seguro que quieres reiniciar todos los ejercicios?')) {
        state = {
            correct: new Set(),
            incorrect: new Set(),
            pending: new Set([1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20])
        };
        
        // Limpiar UI
        document.querySelectorAll('.exercise').forEach(ex => {
            ex.classList.remove('completed');
            ex.querySelector('.answer-input').value = '';
            const resultArea = ex.querySelector('.result-area');
            resultArea.classList.remove('correct', 'incorrect');
            resultArea.style.display = '';
        });
        
        localStorage.removeItem('odooExerciseState');
        updateStats();
    }
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    loadState();
    
    // Botones de comprobar
    document.querySelectorAll('.check-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const exercise = btn.closest('.exercise');
            handleCheck(exercise);
        });
    });
    
    // Botones de ver solución
    document.querySelectorAll('.show-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const exercise = btn.closest('.exercise');
            handleShowSolution(exercise);
        });
    });
    
    // Filtros
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterExercises(btn.dataset.filter);
        });
    });
    
    // Reiniciar
    document.getElementById('resetBtn').addEventListener('click', resetAll);
    
    // Enter en textarea para comprobar
    document.querySelectorAll('.answer-input').forEach(input => {
        input.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'Enter') {
                const exercise = input.closest('.exercise');
                handleCheck(exercise);
            }
        });
    });
});
