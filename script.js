document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // INICIO: DATOS CSV INCRUSTADOS (6 y 7 de Diciembre 2025)
    // ----------------------------------------------------
    const CSV_DATA = `TB;CPB;FECHA;HORA;JOR;PAIS;P1;P2;P;PARTIDO;LV;M1;M2;MF
B1;1;6/12/2025;10:00:00 AM;MAÑ;Grecia Super league;1;12;1,11;Olympiacos v OFI Cret;;;;;
B1;2;6/12/2025;7:00:00 AM;MAÑ;INGLATERRA FEM SUPER LEAGUE;4;12;1,11;Arsenal (F) v Liverpool (F);;;;;
B1;3;7/12/2025;9:30:00 AM;MAÑ;INGLATERRA FEM SUPER LEAGUE;2;10;1,12;Chelsea (F) v Everton (F;;;;;
B1;4;6/12/2025;3:00:00 p. m.;TAR;HOLANDA EREDIVISIE;2;17;1,17;Feyenoord Rotterdam v Zwoll;;;;;
B1;5;6/12/2025;10:00:00 AM;MAÑ;Inglaterra - Premier;2;6;1,25;Manchester City v Sunderlan;;;;;
B1;6;7/12/2025;7:00:00 AM;MAÑ;INGLATERRA FEM SUPER LEAGUE;1;11;1,26;Manchester United (F) v West Ham United (;;;;;
B1;7;6/12/2025;3:05:00 p. m.;TAR;FRANCIA 1;2;5;1,26;PSG v Renne;;;;;
B1;8;6/12/2025;10:00:00 AM;MAÑ;Inglaterra - Premier;13;19;1,27;Newcastle v Burnle;;;;;
B1;9;7/12/2025;3:30:00 p. m.;TAR;Portugal - Primeira Liga;1;16;1,3;CD Tondela v FC Port;V;;;;
B1;10;6/12/2025;9:00:00 AM;MAÑ;ESLOVENIA PRVA LIGA;2;6;1,31;NK Maribor v Alumini;;;;;
B2;1;7/12/2025;3:00:00 p. m.;TAR;ESPAÑA 1;2;12;1,32;Real Madrid v Celta de Vig;;;;;
B2;2;6/12/2025;5:00:00 p. m.;TAR;Ecuador primera A;1;5;1,33;Independiente Del Valle v Libertad ;;;;;
B2;3;7/12/2025;8:30:00 AM;MAÑ;HOLANDA EREDIVISIE;4;14;1,41;AZ Alkmaar v GO Ahead Eagle;;;;;
B2;4;6/12/2025;4:00:00 p. m.;TAR;CHILE PRIMERA;4;11;1,41;Universidad Catolica v Union La Caler;;;;;
B2;5;6/12/2025;10:30:00 AM;MAÑ;Alemania Bundesliga 3;10;20;1,44;TSV 1860 München v FC Schweinfurt 0;;;;;
B2;6;6/12/2025;7:30:00 AM;MAÑ;Italia - Serie A;3;6;1,5;Inter v Com;;;;;
B2;7;7/12/2025;9:00:00 AM;MAÑ;Inglaterra - Premier;5;17;1,57;Brighton v West Ham Unite;;;;;
B2;8;7/12/2025;10:30:00 AM;MAÑ;Alemania Bundesliga 3;6;16;1,57;Hansa Rostock v TSV Alemannia Aache;;;;;
B2;9;7/12/2025;11:30:00 AM;MAÑ;Alemania Bundesliga 1;3;5;1,58;Borussia Dortmund v Hoffenhei;;;;;
B2;10;6/12/2025;8:00:00 AM;MAÑ;ESPAÑA 1;3;7;1,59;Villarreal v Getaf;;;;;
B3;1;6/12/2025;8:00:00 AM;MAÑ;FRANCIA 2;1;13;1,61;Troyes v Rodez Aveyro;;;;;
B3;2;7/12/2025;11:30:00 AM;MAÑ;Polonia - Ekstraklasa ;4;12;1,63;Rakow Czestochowa v GKS Katowic;;;;;
B3;3;6/12/2025;10:30:00 AM;MAÑ;Polonia - I liga;10;13;1,65;Miedz Legnica v Odra Opol;;;;;
B3;4;6/12/2025;2:30:00 p. m.;TAR;Alemania Bundesliga 2;5;8;1,66;SV Darmstadt 98 v Karlsruher S;;;;;
B3;5;7/12/2025;7:30:00 AM;MAÑ;Alemania Bundesliga 2;10;17;1,75;Nurnberg v Greuther Furt;;;;;
B3;6;6/12/2025;12:30:00 p. m.;TAR;Alemania Bundesliga 1;2;7;1,75;RB Leipzig v Eintracht Frankfu;;;;;
B3;7;6/12/2025;2:30:00 p. m.;TAR;EEUU MLS;3;2;1,76;Inter Miami CF v Vancouver Whitecap;;;;;
B3;8;6/12/2025;10:30:00 AM;MAÑ;Polonia - I liga;2;14;1,82;Pogon Grodzisk  v Puszcza;;;;;
B3;9;6/12/2025;7:30:00 AM;MAÑ;Inglaterra - Premier;1;8;1,9;Cardiff City v Huddersfie;;;;;
B3;10;6/12/2025;9:30:00 AM;MAÑ;Alemania Bundesliga 1;10;17;1,91;Cologne v St. Pau;;;;;
B4;1;6/12/2025;7:30:00 AM;MAÑ;Inglaterra - League One;1;8;1,91;Cardiff City v Huddersfie;;;;;
B4;2;7/12/2025;9:00:00 AM;MAÑ;Argentina liga profesional;1;3;1,91;Boca Juniors v Racing Clu;;;;;
B4;3;7/12/2025;9:00:00 AM;MAÑ;Turquía - Super League ;8;14;1,914;Kocaelispor v Kasimpas;;;;;
B4;4;6/12/2025;9:00:00 AM;MAÑ;Portugal - Segunda Liga ;1;7;1,98;Maritimo v Torreens;;;;;
B4;5;6/12/2025;7:30:00 AM;MAÑ;Inglaterra - League Two;10;8;1,99;Colchester v Gillingha;;;;;
B4;6;6/12/2025;12:00:00 AM;MAÑ;Suiza Super liga;1;9;2,05;FC Thun v FC Luzer;;;;;
B4;7;6/12/2025;1:30:00 p. m.;TAR;Grecia Super league;5;8;2,1;Volos NPS v Kifisia;;;;;
B4;8;6/12/2025;2:00:00 p. m.;TAR;HOLANDA EREDIVISIE;16;18;2,12;Heracles Almelo v SC Telsta;;;;;
B4;9;6/12/2025;2:30:00 p. m.;TAR;Suiza Super liga;2;7;2,15;FC St. Gallen v FC Zuric;;;;;
B4;10;6/12/2025;7:00:00 AM;MAÑ;Alemania Bundesliga 2;2;3;2,25;Paderborn v SV Elversber;;;;;`;
    // ----------------------------------------------------
    // FIN: DATOS CSV INCRUSTADOS
    // ----------------------------------------------------


    const blocks = document.querySelectorAll('.match-block');
    const prevBlockBtn = document.getElementById('prevBlockBtn');
    const nextBlockBtn = document.getElementById('nextBlockBtn');
    const blockCounter = document.getElementById('blockCounter');
    const ticketBtn = document.getElementById('ticketBtn');
    const returnFromTicketBtn = document.getElementById('returnFromTicketBtn');
    const blocksContainer = document.getElementById('blocksContainer');
    const ticketScreen = document.getElementById('ticketScreen');
    const selectedMatchesList = document.getElementById('selectedMatchesList');
    const selectedCountSpan = document.getElementById('selected-count');
    const totalOddsDisplay = document.getElementById('total-odds-display');
    const estimatedPayoutDisplay = document.getElementById('estimated-payout-display');
    const stakeInput = document.getElementById('stake-input');
    const generateListBtn = document.getElementById('bet-button');
    const newBetButton = document.getElementById('new-bet-button');
    const betOverallStatus = document.getElementById('bet-overall-status');
    const winnerMessage = document.getElementById('winner-message');
    const winningListsBtn = document.getElementById('winningListsBtn');

    // Elementos de estado y estadÃ­sticas (sin cambios)
    const headerContainer = document.querySelector('.header-container');
    const statsContainer = document.querySelector('.stats-container');
    const generalStatsTitle = document.querySelector('.stats-container h2.general-stats-title');
    const totalMatchesPlayedEl = document.getElementById('total-matches-played');
    const totalMatchesWonEl = document.getElementById('total-matches-won');
    const totalMatchesLostEl = document.getElementById('total-matches-lost');
    const totalMatchesDrawnEl = document.getElementById('total-matches-drawn');
    
    // =========================================================
    // NUEVOS ELEMENTOS PARA LA FUNCIONALIDAD DE NOMBRE DE LISTA
    // =========================================================
    const nameBtn = document.getElementById('name-btn');
    const nameFieldContainer = document.getElementById('name-field-container');
    const listNameInput = document.getElementById('list-name-input');
    const confirmNameBtn = document.getElementById('confirm-name-btn');
    const nameDisplay = document.getElementById('list-name-display');

    let currentBlockIndex = 0;
    let allMatchesData = {};
    let selectedMatches = [];
    let betFinalized = false; 
    let listName = ''; // Almacenará el nombre de la lista

    const matchesPerPage = 10;
    const totalBlocks = 4;

    const columnNames = ["TB", "CPB", "FECHA", "HORA", "JOR", "PAIS", "p1", "p2", "P", "PARTIDO", "LV", "M1", "M2", "MF"];
    const visibleColumnsOrder = ["PARTIDO", "p1", "p2", "P", "PAIS"];

    // --- Funciones de Utilidad ---

    // =========================================================
    // NUEVA FUNCIÃ“N DE CONTROL DE BOTÃ“N DE GENERAR LISTA
    // =========================================================
    function updateGenerateButtonState() {
        const hasSelection = selectedMatches.length > 0;
        const hasName = listName.trim().length > 0;

        if (hasSelection && hasName) {
            generateListBtn.disabled = false;
            generateListBtn.textContent = 'Generar y Descargar Lista';
        } else {
            generateListBtn.disabled = true;
            if (selectedMatches.length === 0) {
                generateListBtn.textContent = 'Selecciona partidos (0)';
            } else if (listName.trim().length === 0) {
                generateListBtn.textContent = 'Asignar Nombre (Obligatorio)';
            }
        }
    }
    // =========================================================

    function resetBet() {
        // ... (resto de lÃ³gica de reset) ...

        // Deseleccionar filas en todos los bloques
        document.querySelectorAll('.match-block tbody tr.selected-row').forEach(row => {
            row.classList.remove('selected-row');
        });

        selectedMatches = [];
        updateSelectedMatchesDisplay(); // Llama a la actualizaciÃ³n para deshabilitar el botÃ³n

        stakeInput.value = '1.000';
        calculatePayout();

        // Ocultar elementos de estado de apuesta (que ahora no se usan)
        betOverallStatus.style.display = 'none';
        winnerMessage.style.display = 'none';
        winnerMessage.style.animation = 'none';

        betFinalized = false;

        blocksContainer.classList.remove('hidden');
        headerContainer.classList.remove('hidden');
        statsContainer.classList.remove('hidden');
        ticketScreen.classList.remove('active');

        currentBlockIndex = 0;
        updateBlockDisplay();
        
        // =========================================================
        // RESETEAR ELEMENTOS DE NOMBRE
        // =========================================================
        listName = '';
        listNameInput.value = '';
        nameDisplay.textContent = 'Sin nombre';
        nameBtn.classList.remove('hidden');
        nameFieldContainer.classList.add('hidden');
        nameDisplay.classList.remove('hidden');
        updateGenerateButtonState(); // Restablecer el estado del botÃ³n
    }

    // =========================================================
    // FUNCIÃ“N CENTRAL: Crea, ordena y descarga el archivo CSV
    // =========================================================
    function generateAndDownloadCSV() {
        if (selectedMatches.length === 0) {
            alert('Por favor, selecciona al menos un partido para generar la lista.');
            return;
        }

        if (listName.trim().length === 0) {
             alert('ERROR: El nombre de la lista es obligatorio para generar el archivo.');
            return;
        }
        
        // 1. Clonar y ordenar los partidos seleccionados por PAIS
        const matchesToExport = [...selectedMatches].sort((a, b) => {
            return a.PAIS.localeCompare(b.PAIS);
        });

        // 2. Definir encabezados del CSV
        const csvHeaders = ["TB", "CPB", "PAIS", "FECHA", "HORA", "PARTIDO", "P"];
        let csvContent = csvHeaders.join(";") + "\n";
        
        // 2.1. AÃ±adir el nombre de la lista como una lÃ­nea de comentario al inicio
        const nameHeader = listName;
        csvContent = `# Nombre de la Lista: ${nameHeader}\n` + csvContent;

        // 3. Formatear el contenido de las filas
        matchesToExport.forEach(match => {
            const row = [
                match.TB,
                match.CPB,
                match.PAIS,
                match.FECHA,
                match.HORA,
                `"${match.PARTIDO.replace(/"/g, '""')}"`, // Escapar comillas dobles y encerrar
                match.P.replace('.', ',') // Asegurar que la cuota use coma para decimales
            ];
            csvContent += row.join(";") + "\n";
        });

        // 4. Crear el BLOB y descargar el archivo
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        
        // Nombre del archivo CSV (Sanitizar el nombre para el archivo)
        const sanitizedName = nameHeader.replace(/[^a-zA-Z0-9_]/g, '_').toUpperCase().substring(0, 25); 
        const filename = `${sanitizedName}_${selectedMatches.length}P.csv`; 

        if (navigator.msSaveBlob) { // Para IE 10+
            navigator.msSaveBlob(blob, filename);
        } else {
            const url = URL.createObjectURL(blob);
            link.setAttribute('href', url);
            link.setAttribute('download', filename);
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url); 
        }

        alert(`Lista generada y descargada exitosamente como "${filename}".`);
        
        betFinalized = true; 
    }
    
    // FunciÃ³n para manejar el botÃ³n de "Nombre"
    function handleNameBtnClick() {
        nameBtn.classList.add('hidden');
        nameFieldContainer.classList.remove('hidden');
        nameDisplay.classList.add('hidden');
        listNameInput.value = listName; // Recargar el nombre si ya existe
        listNameInput.focus();
    }

    // FunciÃ³n para manejar el botÃ³n de "Confirmar Nombre"
    function handleConfirmNameBtnClick() {
        const inputName = listNameInput.value.trim();
        if (inputName.length === 0) {
            alert('Por favor, ingresa un nombre para la lista.');
            listNameInput.focus();
            return;
        }

        listName = inputName;
        nameDisplay.textContent = listName;
        nameDisplay.classList.remove('hidden');
        nameFieldContainer.classList.add('hidden');
        nameBtn.classList.remove('hidden'); // Ocultar el botÃ³n de input, mostrar el de acciÃ³n.
        
        updateGenerateButtonState(); // Actualizar el estado del botÃ³n Generar Lista
    }
    
    function updateSelectedMatchesDisplay() {
        selectedMatchesList.innerHTML = '';
        selectedCountSpan.textContent = selectedMatches.length;

        if (selectedMatches.length === 0) {
             selectedMatchesList.innerHTML = '<p>No hay partidos seleccionados aÃºn.</p>';
        }

        // Si estamos en la pantalla de tiquete, actualizamos el estado del botÃ³n Generar Lista
        if (ticketScreen.classList.contains('active')) {
             updateGenerateButtonState();
        }


        selectedMatches.forEach(match => {
            const div = document.createElement('div');
            div.classList.add('selected-match-item');

            const matchText = document.createElement('span');
            matchText.textContent = `${match.TB}-${match.CPB}: ${match.PARTIDO}`;

            const statusSpan = document.createElement('span');
            statusSpan.classList.add('match-status-display');
            statusSpan.textContent = '';
            statusSpan.style.backgroundColor = 'transparent';
            statusSpan.style.color = 'inherit';
            statusSpan.style.visibility = 'hidden';

            div.appendChild(matchText);
            div.appendChild(statusSpan);
            selectedMatchesList.appendChild(div);
        });
    }

    // --- El resto de funciones se mantienen sin cambios mayores, solo las necesarias ---

    async function loadMatchesData() {
        // ... (lÃ³gica de carga sin cambios) ...
        try {
            const text = CSV_DATA; 
            const lines = text.split('\n').filter(line => line.trim() !== '');

            const dataLines = lines.slice(1);

            let tempAllMatches = dataLines.map((line, index) => {
                const values = line.split(';').map(value => value.trim());
                const match = {};
                columnNames.forEach((colName, i) => {
                    match[colName] = values[i] || '';
                });
                match.id = `match-${match.TB}-${match.CPB}`;
                return match;
            });

            allMatchesData = {
                B1: [],
                B2: [],
                B3: [],
                B4: []
            };

            tempAllMatches.forEach(match => {
                const tbValue = match.TB ? match.TB.toUpperCase() : '';
                if (allMatchesData[tbValue]) {
                    allMatchesData[tbValue].push(match);
                }
            });

            Object.keys(allMatchesData).forEach(blockKey => {
                allMatchesData[blockKey].sort((a, b) => {
                    const cpbA = parseInt(a.CPB);
                    const cpbB = parseInt(b.CPB);
                    return cpbA - cpbB;
                });
            });

            console.log('Datos de partidos cargados y organizados por bloque:', allMatchesData);
            populateMatchBlocks();
            calculateAndDisplayGeneralStats();
            updateCalculator();
        } catch (error) {
            console.error("Error al analizar los datos de partidos:", error);
        }
    }

    function populateMatchBlocks() {
        // ... (lÃ³gica sin cambios) ...
        const blockTBMap = { 0: 'B1', 1: 'B2', 2: 'B3', 3: 'B4' };
        blocks.forEach((block, blockIndex) => {
            const tbody = block.querySelector('tbody');
            if (!tbody) return; 
            tbody.innerHTML = '';
            const currentTB = blockTBMap[blockIndex];
            const matchesForCurrentBlock = allMatchesData[currentTB] || [];
            const displayMatches = matchesForCurrentBlock.slice(0, matchesPerPage);
            displayMatches.forEach(match => {
                const row = document.createElement('tr');
                row.dataset.id = match.id;
                if (selectedMatches.some(sMatch => sMatch.id === match.id)) {
                    row.classList.add('selected-row');
                }
                visibleColumnsOrder.forEach(colName => {
                    const cell = document.createElement('td');
                    cell.textContent = match[colName];
                    row.appendChild(cell);
                });
                tbody.appendChild(row);
            });
            addMatchRowClickListeners(block);
        });
        updateBlockDisplay();
    }

    function addMatchRowClickListeners(blockElement) {
        // ... (lÃ³gica sin cambios) ...
        const rows = blockElement.querySelectorAll('tbody tr');
        rows.forEach(row => {
            row.removeEventListener('click', handleMatchRowClick);
            row.addEventListener('click', handleMatchRowClick);
        });
    }

    function handleMatchRowClick(event) {
        // ... (lÃ³gica sin cambios) ...
        if (betFinalized) {
            alert('Para seleccionar o deseleccionar partidos, inicia una nueva lista.');
            return;
        }
        const row = event.currentTarget;
        const matchId = row.dataset.id;
        if (row.classList.contains('selected-row')) {
            row.classList.remove('selected-row');
            selectedMatches = selectedMatches.filter(match => match.id !== matchId);
        } else {
            if (selectedMatches.length < 24) {
                row.classList.add('selected-row');
                const matchData = Object.values(allMatchesData).flat().find(match => match.id === matchId);
                if (matchData) {
                    selectedMatches.push(matchData);
                }
            } else {
                alert('Has alcanzado el máximo de 24 partidos seleccionados.');
            }
        }
        updateSelectedMatchesDisplay();
        updateCalculator();
    }

    function updateBlockDisplay() {
        // ... (lÃ³gica sin cambios) ...
        blocks.forEach((block, index) => {
            if (index === currentBlockIndex) {
                block.classList.add('active-block');
            } else {
                block.classList.remove('active-block');
            }
        });
        blockCounter.textContent = `${currentBlockIndex + 1}/${totalBlocks}`;

        prevBlockBtn.disabled = currentBlockIndex === 0;
        nextBlockBtn.disabled = currentBlockIndex >= (totalBlocks - 1);

        const tbody = blocks[currentBlockIndex].querySelector('tbody');
        if (tbody) { 
            tbody.innerHTML = '';
            const blockTBMap = { 0: 'B1', 1: 'B2', 2: 'B3', 3: 'B4' };
            const currentTB = blockTBMap[currentBlockIndex];
            const matchesToDisplay = (allMatchesData[currentTB] || []).slice(0, matchesPerPage);

            matchesToDisplay.forEach(match => {
                const row = document.createElement('tr');
                row.dataset.id = match.id;
                if (selectedMatches.some(sMatch => sMatch.id === match.id)) {
                    row.classList.add('selected-row');
                }
                visibleColumnsOrder.forEach(colName => {
                    const cell = document.createElement('td');
                    cell.textContent = match[colName];
                    row.appendChild(cell);
                });
                tbody.appendChild(row);
            });
            addMatchRowClickListeners(blocks[currentBlockIndex]);
        }
    }


    function updateCalculator() {
        // ... (lÃ³gica sin cambios) ...
        let totalOdds = 1.0;
        selectedMatches.forEach(match => {
            const odds = parseFloat(match.P.replace(',', '.'));
            if (!isNaN(odds) && odds > 0) {
                totalOdds *= odds;
            }
        });
        totalOddsDisplay.textContent = totalOdds.toFixed(2);
        calculatePayout();
    }

    function formatStakeInput() {
        // ... (lÃ³gica sin cambios) ...
        let rawValue = stakeInput.value.replace(/[^0-9]/g, '');

        if (rawValue === '') {
            stakeInput.value = '';
        } else {
            let numValue = parseInt(rawValue, 10);
            if (!isNaN(numValue)) {
                stakeInput.value = numValue.toLocaleString('es-CO');
            } else {
                stakeInput.value = '';
            }
        }
        calculatePayout();
    }


    function calculatePayout() {
        // ... (lÃ³gica sin cambios) ...
        const rawStake = stakeInput.value.replace(/\./g, '');
        let stake = parseInt(rawStake, 10);

        if (isNaN(stake) || stake < 1000) {
            stake = 1000;
            if (document.activeElement !== stakeInput && stakeInput.value !== '') {
                stakeInput.value = '1.000';
            } else if (stakeInput.value === '') {
                stakeInput.value = '';
            }
        } else {
            if (stakeInput.value !== '') {
                stakeInput.value = stake.toLocaleString('es-CO');
            }
        }

        const totalOdds = parseFloat(totalOddsDisplay.textContent);
        const estimatedPayout = stake * totalOdds;
        estimatedPayoutDisplay.textContent = `$ ${estimatedPayout.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }

    stakeInput.addEventListener('focus', () => {
        // ... (lÃ³gica sin cambios) ...
        const currentValue = stakeInput.value.replace(/\./g, '');
        stakeInput.value = currentValue;
    });

    stakeInput.addEventListener('blur', () => {
        // ... (lÃ³gica sin cambios) ...
        calculatePayout();
    });

    stakeInput.addEventListener('input', formatStakeInput);

    function calculateAndDisplayGeneralStats() {
        // ... (lÃ³gica sin cambios) ...
        let totalJugados = 0;
        let totalGanados = 0;
        let totalPerdidos = 0;
        let totalEmpatados = 0;

        Object.values(allMatchesData).forEach(blockMatches => {
            blockMatches.forEach(match => {
                totalJugados++;
                const mf = match.MF ? match.MF.toUpperCase() : '';

                if (mf === 'G') {
                    totalGanados++;
                } else if (mf === 'P') {
                    totalPerdidos++;
                } else if (mf === 'E') {
                    totalEmpatados++;
                }
            });
        });

        const baseParaPorcentaje = 40; 
        const porcentajeJugados = ((totalJugados / baseParaPorcentaje) * 100).toFixed(1);
        const porcentajeGanados = ((totalGanados / baseParaPorcentaje) * 100).toFixed(1);
        const porcentajePerdidos = ((totalPerdidos / baseParaPorcentaje) * 100).toFixed(1);
        const porcentajeEmpatados = ((totalEmpatados / baseParaPorcentaje) * 100).toFixed(1);

        totalMatchesPlayedEl.textContent = `${totalJugados} (${porcentajeJugados}%)`;
        totalMatchesWonEl.textContent = `${totalGanados} (${porcentajeGanados}%)`;
        totalMatchesLostEl.textContent = `${totalPerdidos} (${porcentajePerdidos}%)`;
        totalMatchesDrawnEl.textContent = `${totalEmpatados} (${porcentajeEmpatados}%)`;
    }

    // --- Event Listeners ---

    nextBlockBtn.addEventListener('click', () => {
        // ... (lÃ³gica sin cambios) ...
        if (currentBlockIndex < totalBlocks - 1) {
            currentBlockIndex++;
            updateBlockDisplay();
        }
    });

    prevBlockBtn.addEventListener('click', () => {
        // ... (lÃ³gica sin cambios) ...
        if (currentBlockIndex > 0) {
            currentBlockIndex--;
            updateBlockDisplay();
        }
    });

    ticketBtn.addEventListener('click', () => {
        blocksContainer.classList.add('hidden');
        headerContainer.classList.add('hidden');
        statsContainer.classList.add('hidden');
        ticketScreen.classList.add('active');
        updateSelectedMatchesDisplay();
        calculatePayout();
        
        // Inicializar el display y el estado del botÃ³n al entrar
        nameDisplay.textContent = listName || 'Sin nombre';
        nameFieldContainer.classList.add('hidden');
        nameDisplay.classList.remove('hidden');
        nameBtn.classList.remove('hidden');
        
        updateGenerateButtonState();
    });

    returnFromTicketBtn.addEventListener('click', () => {
        if (betFinalized) {
            resetBet(); // Si la lista ya se generÃ³, resetea todo al retornar
        } else {
            // Si no se ha generado la lista, solo regresa a la vista de bloques
            ticketScreen.classList.remove('active');
            blocksContainer.classList.remove('hidden');
            headerContainer.classList.remove('hidden');
            statsContainer.classList.remove('hidden');
            updateBlockDisplay();
        }
    });

    // Event Listeners para la funcionalidad de nombre
    nameBtn.addEventListener('click', handleNameBtnClick);
    confirmNameBtn.addEventListener('click', handleConfirmNameBtnClick);
    listNameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleConfirmNameBtnClick();
        }
    });

    // Reemplazar la lÃ³gica de apuesta por la generaciÃ³n de CSV
    generateListBtn.addEventListener('click', generateAndDownloadCSV);

    newBetButton.addEventListener('click', resetBet);

    // Event Listener para el botÃ³n "Listas Ganadoras"
    winningListsBtn.addEventListener('click', () => {
        const originalText = winningListsBtn.textContent;
        winningListsBtn.textContent = 'Listas en proceso...';
        winningListsBtn.disabled = true;

        const messageDiv = document.createElement('div');
        messageDiv.textContent = 'Listas en proceso...';
        messageDiv.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background-color: #0000CD;
            color: #FFFF00;
            padding: 20px 30px;
            border-radius: 10px;
            font-size: 1.5em;
            z-index: 1000;
            box-shadow: 0 5px 15px rgba(0,0,0,0.3);
            text-align: center;
        `;
        document.body.appendChild(messageDiv);

        setTimeout(() => {
            messageDiv.remove();
            winningListsBtn.textContent = originalText;
            winningListsBtn.disabled = false;
        }, 3000);
    });

    // --- InicializaciÃ³n ---
    loadMatchesData();
    // Establecer el texto del tÃ­tulo de estadÃ­sticas generales
    if (generalStatsTitle) {
        generalStatsTitle.textContent = "Estadisticas del (06/12/25) a (07/12/2025)";
    }
    
    // Inicializar el botÃ³n de generar lista al cargar la pÃ¡gina
    updateGenerateButtonState();
});