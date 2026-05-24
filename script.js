document.addEventListener('DOMContentLoaded', () => {
    // ---- PASSWORD PROTECTION ----
    const password = prompt("ACCESO RESTRINGIDO. Por favor, introduce la contraseña del administrador:");
    if (password !== "1234") {
        alert("Acceso denegado. Contraseña incorrecta o cancelada.");
        window.location.href = "../proyecto intermodular/index.html";
        return; // Stop execution
    }

    const tableBody = document.getElementById('reservations-body');
    const emptyState = document.getElementById('empty-state');
    const totalCount = document.getElementById('total-count');

    // Function to load and render reservations
    function loadReservations() {
        // Fetch from local storage
        const reservations = JSON.parse(localStorage.getItem('spaceX_reservations')) || [];
        
        // Update counter
        totalCount.innerText = reservations.length;

        // Clear current table
        tableBody.innerHTML = '';

        if (reservations.length === 0) {
            emptyState.classList.remove('hidden');
        } else {
            emptyState.classList.add('hidden');
            
            // Sort by newest first
            reservations.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

            reservations.forEach(res => {
                const tr = document.createElement('tr');
                
                // Format the timestamp
                const regDate = new Date(res.timestamp).toLocaleString('es-ES');
                
                // Translate reason to readable text
                let reasonText = res.reason;
                switch(res.reason) {
                    case 'tour': reasonText = 'Tour General'; break;
                    case 'business': reasonText = 'Negocios / Proveedor'; break;
                    case 'press': reasonText = 'Prensa'; break;
                    case 'other': reasonText = 'Otro'; break;
                }

                tr.innerHTML = `
                    <td style="font-family: monospace; color: #888;">#${res.id.toString().slice(-6)}</td>
                    <td style="font-weight: bold;">${res.name}</td>
                    <td>${res.email}</td>
                    <td>${res.date}</td>
                    <td><span style="background: #222; padding: 0.2rem 0.5rem; font-size: 0.8rem;">${reasonText.toUpperCase()}</span></td>
                    <td style="color: #888; font-size: 0.8rem;">${regDate}</td>
                    <td><button class="delete-btn" data-id="${res.id}">ELIMINAR</button></td>
                `;
                tableBody.appendChild(tr);
            });

            // Attach delete events
            document.querySelectorAll('.delete-btn').forEach(btn => {
                btn.addEventListener('click', deleteReservation);
            });
        }
    }

    function deleteReservation(e) {
        const idToDelete = e.target.getAttribute('data-id');
        if (confirm(`¿Estás seguro de que quieres eliminar la reserva #${idToDelete.slice(-6)}?`)) {
            let reservations = JSON.parse(localStorage.getItem('spaceX_reservations')) || [];
            reservations = reservations.filter(res => res.id.toString() !== idToDelete);
            localStorage.setItem('spaceX_reservations', JSON.stringify(reservations));
            
            // Reload table
            loadReservations();
        }
    }

    // Initial load
    loadReservations();
});
