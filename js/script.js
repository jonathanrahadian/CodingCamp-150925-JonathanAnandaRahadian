// Menunggu hingga seluruh konten HTML dimuat sebelum menjalankan script
document.addEventListener('DOMContentLoaded', function () {

    // --- 1. MEMILIH ELEMEN HTML ---
    // Memilih elemen-elemen yang akan kita gunakan dari file HTML
    const todoForm = document.getElementById('todo-form');
    const todoInput = document.getElementById('todo-input');
    const dateInput = document.getElementById('date-input');
    const todoList = document.getElementById('todo-list');
    const deleteAllBtn = document.getElementById('delete-all-btn');

    // --- 2. EVENT LISTENERS ---
    // Menambahkan 'pendengar' untuk form. Saat form disubmit, jalankan fungsi addTodo
    todoForm.addEventListener('submit', addTodo);

    // Menambahkan 'pendengar' untuk daftar tugas. Ini untuk menangani klik pada tombol complete & delete
    todoList.addEventListener('click', handleTaskActions);

    // Menambahkan 'pendengar' untuk tombol 'Delete All'
    deleteAllBtn.addEventListener('click', deleteAllTasks);

    // Memeriksa status daftar tugas saat halaman dimuat pertama kali
    checkEmptyState();

    // --- 3. FUNCTIONS (FUNGSI-FUNGSI) ---

    /**
     * Fungsi untuk menambahkan tugas baru ke dalam daftar.
     */
    function addTodo(event) {
        // Mencegah halaman refresh saat tombol submit diklik
        event.preventDefault();

        // Mengambil nilai dari input teks dan tanggal
        const taskText = todoInput.value.trim(); // .trim() untuk menghapus spasi di awal & akhir
        const taskDate = dateInput.value;

        // --- Validasi Input ---
        // Jika input teks kosong, tampilkan peringatan dan hentikan fungsi
        if (taskText === '') {
            alert('Task cannot be empty. Please enter a to-do.');
            return; // Hentikan eksekusi fungsi
        }

        // --- Membuat Elemen Tugas Baru (li) ---
        const li = document.createElement('li');

        // Mengisi HTML di dalam elemen <li> yang baru dibuat
        li.innerHTML = `
            <span class="task-text">${taskText}</span>
            <span class="task-date">${formatDate(taskDate)}</span>
            <span class="task-status">Pending</span>
            <div class="task-actions">
                <button class="complete-btn">✔️</button>
                <button class="delete-btn">🗑️</button>
            </div>
        `;

        // Menambahkan elemen <li> yang sudah jadi ke dalam <ul> (todoList)
        todoList.appendChild(li);

        // Mengosongkan kembali input setelah tugas ditambahkan
        todoInput.value = '';
        dateInput.value = '';

        // Memperbarui status pesan "No task found"
        checkEmptyState();
    }

    /**
     * Fungsi untuk menangani aksi pada tugas (complete atau delete).
     */
    function handleTaskActions(event) {
        const item = event.target; // Mendapatkan elemen yang di-klik (misal: tombol)

        // Jika yang di-klik adalah tombol delete
        if (item.classList.contains('delete-btn')) {
            const taskItem = item.closest('li'); // Cari elemen <li> terdekat dari tombol
            taskItem.remove(); // Hapus elemen <li> tersebut
        }

        // Jika yang di-klik adalah tombol complete
        if (item.classList.contains('complete-btn')) {
            const taskItem = item.closest('li'); // Cari elemen <li> terdekat
            taskItem.classList.toggle('completed'); // Tambah/hapus class 'completed'

            // Mengubah teks status
            const statusElement = taskItem.querySelector('.task-status');
            if (taskItem.classList.contains('completed')) {
                statusElement.textContent = 'Completed';
                statusElement.style.color = '#4CAF50'; // Warna hijau
            } else {
                statusElement.textContent = 'Pending';
                statusElement.style.color = 'var(--primary-orange)'; // Kembali ke warna orange
            }
        }

        // Memperbarui status pesan "No task found" setelah ada aksi
        checkEmptyState();
    }

    /**
     * Fungsi untuk menghapus semua tugas dari daftar.
     */
    function deleteAllTasks() {
        // Tampilkan konfirmasi sebelum menghapus semua
        if (confirm('Are you sure you want to delete all tasks?')) {
            todoList.innerHTML = ''; // Menghapus semua isi dari <ul>
            checkEmptyState(); // Periksa kembali status daftar
        }
    }

    /**
     * Fungsi untuk menampilkan atau menyembunyikan pesan "No task found".
     */
    function checkEmptyState() {
        if (todoList.children.length === 0) {
            // Jika tidak ada tugas, buat dan tampilkan pesan
            const emptyMsg = document.createElement('li');
            emptyMsg.className = 'empty-msg';
            emptyMsg.textContent = 'No task found';
            todoList.appendChild(emptyMsg);
        } else {
            // Jika ada tugas, hapus pesan jika ada
            const emptyMsg = todoList.querySelector('.empty-msg');
            if (emptyMsg) {
                emptyMsg.remove();
            }
        }
    }

    /**
     * Fungsi kecil untuk memformat tanggal (opsional tapi bagus).
     * Mengubah format YYYY-MM-DD menjadi DD/MM/YYYY.
     */
    function formatDate(dateString) {
        if (!dateString) return 'No due date';
        const [year, month, day] = dateString.split('-');
        return `${day}/${month}/${year}`;
    }

});