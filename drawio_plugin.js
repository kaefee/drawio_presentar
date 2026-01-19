Draw.loadPlugin(function(ui) {
    var graph = ui.editor.graph;
    var steps = [];
    var currentStep = -1;

    // Función para encontrar y ordenar celdas con la propiedad 'step'
    function updateSteps() {
        steps = [];
        var model = graph.getModel();
        var cells = model.cells;

        for (var id in cells) {
            var cell = cells[id];
            var stepValue = graph.convertValueToString(cell); // O buscar en metadatos
            // Buscamos en los metadatos de la celda si existe el atributo 'step'
            var stepNum = cell.getAttribute('step');
            
            if (stepNum) {
                steps.push({
                    number: parseInt(stepNum),
                    cell: cell
                });
            }
        }
        // Ordenar por el número de paso
        steps.sort((a, b) => a.number - b.number);
    }

    // Función para navegar y hacer zoom
    function navigateTo(index) {
        if (index >= 0 && index < steps.length) {
            currentStep = index;
            var cell = steps[index].cell;
            
            // Centrar la celda y aplicar zoom automático
            graph.view.setCenter(graph.view.getBounds([cell]).getCenterPoint(), true);
            
            // Animación de zoom: Ajusta la escala para que la celda ocupe el 60% de la vista
            var b = graph.view.getBounds([cell]);
            var cw = graph.container.clientWidth;
            var ch = graph.container.clientHeight;
            var scale = Math.min(cw / b.width, ch / b.height) * 0.6;
            
            // Aplicar escala con transición (si está habilitado en draw.io)
            ui.editor.graph.view.setScale(scale);
            ui.editor.graph.scrollCellToVisible(cell, true);
        }
    }

    // Crear la interfaz de usuario (Ventana flotante)
    var div = document.createElement('div');
    div.style.padding = '10px';
    div.style.textAlign = 'center';

    var prevBtn = document.createElement('button');
    prevBtn.innerHTML = '◄ Ant.';
    prevBtn.onclick = function() { updateSteps(); navigateTo(currentStep - 1); };

    var nextBtn = document.createElement('button');
    nextBtn.innerHTML = 'Sig. ►';
    nextBtn.style.marginLeft = '10px';
    nextBtn.onclick = function() { updateSteps(); navigateTo(currentStep + 1); };

    div.appendChild(prevBtn);
    div.appendChild(nextBtn);

    var wnd = new mxWindow('Prezi Navigator', div, 20, 40, 150, 60, true, true);
    wnd.destroyOnClose = false;
    wnd.setMaximizable(false);
    wnd.setResizable(false);
    wnd.setVisible(true);
});
