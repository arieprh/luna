// Terjemahan antarmuka Luna: ID/EN (fork arieprh)
(() => {
  const lunaScroll = document.createElement('style');
  lunaScroll.textContent = `
    #panelOverlay, #luna-wm-body, #audioSection, #luna-wm-panel {
      scrollbar-width: thin; scrollbar-color: #52525b transparent;
    }
    #panelOverlay::-webkit-scrollbar, #luna-wm-body::-webkit-scrollbar,
    #audioSection::-webkit-scrollbar, #luna-wm-panel::-webkit-scrollbar {
      width: 6px; height: 6px;
    }
    #panelOverlay::-webkit-scrollbar-track, #luna-wm-body::-webkit-scrollbar-track,
    #audioSection::-webkit-scrollbar-track, #luna-wm-panel::-webkit-scrollbar-track {
      background: transparent;
    }
    #panelOverlay::-webkit-scrollbar-thumb, #luna-wm-body::-webkit-scrollbar-thumb,
    #audioSection::-webkit-scrollbar-thumb, #luna-wm-panel::-webkit-scrollbar-thumb {
      background: #3f3f46; border-radius: 999px;
    }
    #panelOverlay::-webkit-scrollbar-thumb:hover, #luna-wm-body::-webkit-scrollbar-thumb:hover,
    #audioSection::-webkit-scrollbar-thumb:hover, #luna-wm-panel::-webkit-scrollbar-thumb:hover {
      background: #71717a;
    }
    html { scrollbar-width: thin; scrollbar-color: #52525b transparent; }
    *::-webkit-scrollbar { width: 6px; height: 6px; }
    *::-webkit-scrollbar-track { background: transparent; }
    *::-webkit-scrollbar-thumb { background: #3f3f46; border-radius: 999px; }
    *::-webkit-scrollbar-thumb:hover { background: #71717a; }
  `;
  document.head.appendChild(lunaScroll);
  const KAMUS = {
 "Luna: AI Video Clipper & Downloader": "Luna: Pemotong Klip Video AI & Pengunduh",
 "Open sidebar": "Buka bilah sisi",
 "Sidebar navigation": "Navigasi bilah sisi",
 "Luna": "Luna",
 "Close sidebar": "Tutup bilah sisi",
 "Primary sections": "Bagian utama",
 "Create": "Buat",
 "Workspace": "Ruang Kerja",
 "Workspaces": "Ruang Kerja",
 "Guide": "Panduan",
 "Settings": "Pengaturan",
 "Theme preview (Dark mode)": "Pratinjau tema (Mode Gelap)",
 "Theme": "Tema",
 "Theme preview": "Pratinjau tema",
 "Dark": "Gelap",
 "Light": "Terang",
 "Main navigation": "Navigasi utama",
 "Studio": "Studio",
 "AI Clipper": "AI Clipper",
 "Ready when you are.": "Siap saat Anda siap.",
 "Workflow mode": "Mode alur kerja",
 "Paste a YouTube link": "Tempel tautan YouTube",
 "Platform": "Platform",
 "YouTube": "YouTube",
 "Instagram": "Instagram",
 "Reels": "Reels",
 "TikTok": "TikTok",
 "Full HD Video": "Video Full HD",
 "1080p FHD": "1080p FHD",
 "720p HD": "720p HD",
 "9:16 Vertical": "9:16 Vertikal",
 "16:9 Wide": "16:9 Lebar",
 "1:1 Square": "1:1 Persegi",
 "3:4 Portrait": "3:4 Potret",
 "5 Clips": "5 Klip",
 "3 Clips": "3 Klip",
 "7 Clips": "7 Klip",
 "Custom": "Kustom",
 "Max 15": "Maks 15",
 "Apply": "Terapkan",
 "11-15 clips require video > 30 min": "11-15 klip memerlukan video > 30 menit",
 "Center Crop": "Potong Tengah",
 "Static 9:16 center crop": "Pangkas tengah 9:16 statis",
 "Face Track": "Lacak Wajah",
 "Follows 1 main speaker": "Mengikuti 1 pembicara utama",
 "Dual Split": "Split Ganda",
 "Top & bottom 2 speakers": "2 pembicara atas & bawah",
 "Gaming Split": "Split Gaming",
 "Facecam top, game bottom": "Facecam atas, game bawah",
 "Options": "Opsi",
 "Original": "Asli",
 "Start:": "Mulai:",
 "End:": "Selesai:",
 "Add clip segment": "Tambah segmen klip",
 "Download": "Unduh",
 "Thumbnail": "Thumbnail",
 "Video Title Preview": "Pratinjau Judul Video",
 "Processing media": "Memproses media",
 "Preparing download pipeline": "Menyiapkan alur unduhan",
 "JOB-0000": "JOB-0000",
 "Cancel the current process": "Batalkan proses saat ini",
 "Cancel": "Batal",
 "Processing complete": "Pemrosesan selesai",
 "All tasks completed and were saved to workspace:": "Semua tugas selesai dan disimpan ke Workspace:",
 "Open Workspace": "Buka Workspace",
 "Generated Results": "Hasil yang Dihasilkan",
 "Media is ready to watch and download.": "Media siap ditonton dan diunduh.",
 "Download all clips as a ZIP file": "Unduh semua klip sebagai file ZIP",
 "0 MB": "0 MB",
 "Filter projects by platform": "Filter proyek berdasarkan platform",
 "All": "Semua",
 "All Types": "Semua Jenis",
 "AI Clips": "AI Clips",
 "Video Trimmer": "Pemangkas Video",
 "Full Video": "Video Lengkap",
 "Audio MP3": "Audio MP3",
 "Newest": "Terbaru",
 "Oldest": "Terlama",
 "Most Files": "File Terbanyak",
 "Name A-Z": "Nama A-Z",
 "Search videos, titles, captions...": "Cari video, judul, caption...",
 "Empty Workspace": "Workspace Kosong",
 "No projects in Workspace yet.": "Belum ada proyek di Workspace.",
 "Open Studio": "Buka Studio",
 "Loading Workspace...": "Memuat Workspace...",
 "Back": "Kembali",
 "proj_...": "proj_...",
 "Workspace actions": "Aksi Workspace",
 "0 Media Files": "0 File Media",
 "0 MB Total": "Total 0 MB",
 "Media File List": "Daftar File Media",
 "Landscape": "Lanskap",
 "Portrait": "Potret",
 "Square": "Persegi",
 "0 files shown": "0 file ditampilkan",
 "There are no files in this workspace yet.": "Belum ada file di workspace ini.",
 "ID: -": "ID: -",
 "Canvas controls": "Kontrol kanvas",
 "Reset Card Positions": "Atur Ulang Posisi Kartu",
 "Rename Workspace": "Ganti Nama Workspace",
 "Delete Workspace": "Hapus Workspace",
 "Zoom In": "Perbesar",
 "Reset Zoom": "Atur Ulang Zoom",
 "Zoom Out": "Perkecil",
 "Documentation sections": "Bagian dokumentasi",
 "Workflow": "Alur Kerja",
 "Instagram Reels": "Instagram Reels",
 "Documentation": "Dokumentasi",
 "Features & Modes": "Fitur & Mode",
 "Luna Studio": "Luna Studio",
 "Setup & Requirements": "Penyiapan & Persyaratan",
 "Support": "Dukungan",
 "FAQ": "FAQ",
 "Luna Docs": "Luna Docs",
 "YouTube Workflow": "Alur Kerja YouTube",
 "Select a YouTube mode below to trace every node from URL input to Workspace output.": "Pilih mode YouTube di bawah untuk melacak setiap node dari input URL hingga output Workspace.",
 "YouTube modes": "Mode YouTube",
 "AI Short Clips": "Klip Pendek AI",
 "Instagram Reels modes": "Mode Instagram Reels",
 "Video MP4": "Video MP4",
 "TikTok modes": "Mode TikTok",
 "Operating Mode": "Mode Operasi",
 "Output & Key": "Output & Kunci",
 "Use It For": "Gunakan Untuk",
 "No API key": "Tanpa API key",
 "Download full YouTube videos (1080p or 720p at highest native frame rate, with optional aspect ratio crop), Instagram Reels, or clean TikTok MP4s, ready to edit in Full Video Studio.": "Unduh video YouTube lengkap (1080p atau 720p pada frame rate asli tertinggi, dengan crop rasio aspek opsional), Instagram Reels, atau MP4 TikTok bersih, siap diedit di Full Video Studio.",
 "Dedicated AI Clipper Tab": "Tab AI Clipper Khusus",
 "LLM or Local Offline": "LLM atau Offline Lokal",
 "Extract 3-7 ranked clips with Center Crop, Face Track, Dual Split, or Gaming Split and Fast Partial section fetch for long VODs, then style subtitles cleanly in AI Clipper Studio.": "Ekstrak 3-7 klip berperingkat dengan Crop Tengah, Pelacakan Wajah, Split Ganda, atau Split Gaming dan pengambilan bagian parsial cepat untuk VOD panjang, lalu tata gaya subtitle dengan rapi di AI Clipper Studio.",
 "Cut exact start/end timestamp ranges locally without using AI quota, bundled with one-click .ZIP export.": "Potong rentang timestamp awal/akhir secara persis secara lokal tanpa menggunakan kuota AI, disertai ekspor .ZIP sekali klik.",
 "320 kbps stereo .MP3": "320 kbps stereo .MP3",
 "Extract high-bitrate audio tracks into dedicated Audio MP3 workspaces for podcasts, voiceovers, or music.": "Ekstrak trek audio bitrate tinggi ke workspace Audio MP3 khusus untuk podcast, voiceover, atau musik.",
 "Downloader & Clipper Canvas Controls": "Kontrol Canvas Downloader & Clipper",
 "Source Node (Left Side)": "Node Sumber (Sisi Kiri)",
 "Displays the fetched video title, channel/author metadata, source URL, and clip count anchoring the left side of the Clipper Canvas workspace.": "Menampilkan judul video yang diambil, metadata kanal/penulis, URL sumber, dan jumlah klip yang menjadi jangkar di sisi kiri workspace Clipper Canvas.",
 "Clip Cards & Studio Entry": "Kartu Klip & Akses Studio",
 "export, and one-click entry into Luna Studio.": "ekspor, dan akses sekali klik ke Luna Studio.",
 "Cancel & Retry Failed": "Batalkan & Coba Ulang yang Gagal",
 "Running jobs can be cancelled mid-flight from the task tracker, and failed downloads or clips can be retried individually without re-running completed work.": "Pekerjaan yang berjalan dapat dibatalkan di tengah proses dari pelacak tugas, dan unduhan atau klip yang gagal dapat dicoba ulang satu per satu tanpa menjalankan ulang pekerjaan yang sudah selesai.",
 "Navigation, Theme & Studio Backgrounds": "Navigasi, Tema & Latar Studio",
 "Side or Top Navigation": "Navigasi Samping atau Atas",
 "Switch anytime under": "Ganti kapan saja di",
 "between the collapsible": "di antara yang dapat diciutkan",
 "Side": "Sisi",
 "navigation drawer (with Quick Create, Recent Workspaces, Guide, Settings, and Theme controls) and the centered": "laci navigasi (dengan Quick Create, Workspace Terbaru, Panduan, Pengaturan, dan kontrol Tema) dan yang di tengah",
 "Top": "Atas",
 "pill bar. Your layout choice persists across restarts.": "bilah pil. Pilihan tata letak Anda tetap tersimpan setelah mulai ulang.",
 "Dark & Light Mode": "Mode Gelap & Terang",
 "Toggle": "Alihkan",
 "or": "atau",
 "from the bottom of the Side navigation panel. In Dark mode, pick from 10 backdrops in": "dari bagian bawah panel navigasi samping. Dalam mode Gelap, pilih dari 10 latar di",
 "(including": "(termasuk",
 "Default Dark": "Default Dark",
 "Lunar Waves": "Lunar Waves",
 "WebGL motion, and 8 static cosmic gradients). In Light mode, Luna automatically switches to the clean Default Light backdrop while keeping your Dark preset saved.": "gerakan WebGL, dan 8 gradasi kosmik statis). Dalam mode Terang, Luna otomatis beralih ke latar Default Light yang bersih sambil menyimpan preset Gelap Anda.",
 "Studio Mode": "Mode Studio",
 "Supported Workspaces": "Workspace yang Didukung",
 "Key Editing Tools": "Alat Pengeditan Utama",
 "Full Video Studio": "Studio Video Lengkap",
 "Non-Destructive NLE": "NLE Non-Destruktif",
 "YouTube Full Video, Instagram Reels, TikTok MP4": "YouTube Full Video, Instagram Reels, TikTok MP4",
 "Multi-block timeline cuts, Auto Cut Silence, 2D Speed Curve, Aspect Ratio reframing, 6 Looks + 7 Adjust sliders, Smart Audio, multi-layer music & volume keyframes, and MP3 extraction.": "Pemotongan timeline multi-blok, Auto Cut Silence, Kurva Kecepatan 2D, pembingkaian ulang Rasio Aspek, 6 Looks + 7 slider Adjust, Smart Audio, musik multi-lapis & keyframe volume, dan ekstraksi MP3.",
 "AI Clipper Studio": "AI Clipper Studio",
 "Short-Form Polish": "Penyempurnaan Format Pendek",
 "Full Video Studio Tools": "Alat Studio Video Lengkap",
 "Timeline & Cuts": "Timeline & Potongan",
 "Split clips at the playhead (": "Pisahkan klip di playhead (",
 "), trim left (": "), pangkas kiri (",
 "), ripple-delete blocks (": "), hapus blok dengan ripple (",
 "), long-press any video block to reorder it, or run": "), tekan lama blok video mana pun untuk mengurutkan ulang, atau jalankan",
 "Auto Cut Silence": "Auto Cut Silence",
 "to strip dead pauses automatically. Zoom smoothly from": "untuk menghapus jeda hening secara otomatis. Zoom mulus dari",
 "to": "ke",
 "), toggle": "), alihkan",
 "Fit-to-Content": "Sesuaikan ke Konten",
 "), and snap edges with Magnetic Snap (": "), dan rekatkan tepi dengan Magnetic Snap (",
 "Basic, Crop & Smart Audio": "Dasar, Pangkas & Smart Audio",
 "Switch between": "Beralih antara",
 ", and": ", dan",
 "with a live dimmed full-frame crop guide: drag the bright box per segment to reframe, lock the cropped preview, or center back to 50%. Adjust per-block clip volume and enable": "dengan panduan pangkas bingkai penuh yang diredupkan secara langsung: seret kotak terang per segmen untuk membingkai ulang, kunci pratinjau pangkas, atau kembalikan ke tengah 50%. Sesuaikan volume klip per blok dan aktifkan",
 "Smart Audio": "Smart Audio",
 "(Normalize": "(Normalisasi",
 ", Voice Denoise, Auto-Duck Music) while keeping instant lossless video copy.": ", Peredam Bising Suara, Musik Auto-Duck) sambil mempertahankan salinan video lossless instan.",
 "Speed & 2D Speed Curve": "Kecepatan & Kurva Kecepatan 2D",
 "Set constant clip speed (": "Atur kecepatan klip konstan (",
 ") or switch to": ") atau beralih ke",
 "Curve": "Kurva",
 "mode for smooth speed ramps (": "mode untuk ramp kecepatan mulus (",
 ", or custom). Drag any of the 5 curve points horizontally and vertically, or double-click a point to reset it to": ", atau kustom). Seret salah satu dari 5 titik kurva secara horizontal dan vertikal, atau klik ganda titik untuk mengembalikannya ke",
 "Adjust & Looks": "Penyesuaian & Gaya",
 "Apply 6 curated Looks (": "Terapkan 6 Gaya pilihan (",
 ") and fine-tune 7 scrub-bars: Brightness, Exposure, Contrast, Saturation, Warmth, Sharpness, and Vignette. Double-click any scrub-bar to reset it to": ") dan sesuaikan 7 slider: Kecerahan, Eksposur, Kontras, Saturasi, Kehangatan, Ketajaman, dan Vignette. Klik ganda slider mana pun untuk mengembalikannya ke",
 "; returning all sliders to": "; mengembalikan semua slider ke",
 "restores": "akan memulihkan",
 "automatically.": "secara otomatis.",
 "Multi-Layer Audio & Mute": "Audio Multi-Lapis & Bisukan",
 "button mutes the clip's source audio in both preview and export, while the bottom toolbar speaker icon only mutes your local preview speaker.": "tombol membisukan audio sumber klip di pratinjau dan ekspor, sedangkan ikon speaker di toolbar bawah hanya membisukan speaker pratinjau lokal Anda.",
 "Smart Export & Full Render Notice": "Ekspor Pintar & Pemberitahuan Render Penuh",
 "All edits are non-destructive (": "Semua edit bersifat non-destruktif (",
 ") and never overwrite your source file. Trims, multi-block cuts, background music, and Smart Audio use instant lossless stream copy (": ") dan tidak pernah menimpa file sumber Anda. Pemangkasan, potongan multi-blok, musik latar, dan Smart Audio menggunakan salinan stream lossless instan (",
 "). When pixel-level edits are active (": "). Saat edit tingkat piksel aktif (",
 "Adjust": "Sesuaikan",
 "Aspect Ratio Crop": "Pangkas Rasio Aspek",
 "Speed / Curve": "Kecepatan / Kurva",
 ", or": ", atau",
 "Subtitles": "Subtitle",
 "AI Clipper Options Tuning": "Penyetelan Opsi AI Clipper",
 "Before generating clips in the": "Sebelum membuat klip di",
 "tab, open": "tab, buka",
 "to tune Clip Duration (": "untuk menyetel Durasi Klip (",
 "or custom min/max seconds), Moment Focus prompts, Fast Mode partial ingest, burned-in captions, or stitched Compilation mode.": "atau detik min/maks khusus), prompt Moment Focus, ingest parsial Mode Cepat, caption tertanam, atau mode Kompilasi yang disambung.",
 "Studio Keyboard Shortcuts": "Pintasan Keyboard Studio",
 "Split clip at playhead, Trim Left to playhead, or Trim Right to playhead": "Pisahkan klip di playhead, Pangkas Kiri ke playhead, atau Pangkas Kanan ke playhead",
 "Delete the selected video block or audio clip": "Hapus blok video atau klip audio yang dipilih",
 "Undo and Redo edits (supports cuts, speed, crop, color, audio & sliders)": "Urungkan dan Ulangi edit (mendukung potongan, kecepatan, pangkas, warna, audio & slider)",
 "Save Studio draft immediately / Toggle full-size stage preview (": "Simpan draf Studio segera / Alihkan pratinjau panggung ukuran penuh (",
 "exits)": "keluar)",
 "Toggle Magnetic Snap, toggle Fit-to-Content timeline, or zoom timeline at cursor": "Alihkan Magnetic Snap, alihkan timeline Fit-to-Content, atau perbesar timeline di kursor",
 "1. FFmpeg, yt-dlp & Deno Runtime": "1. Runtime FFmpeg, yt-dlp & Deno",
 "installed automatically": "terpasang otomatis",
 "Running": "Berjalan",
 "(Windows),": "(Windows),",
 "(macOS/Linux), or Docker sets up Python dependencies,": "(macOS/Linux), atau Docker menyiapkan dependensi Python,",
 ", and the": ", dan",
 "JavaScript runtime required for modern YouTube streams.": "runtime JavaScript yang diperlukan untuk stream YouTube modern.",
 "Copy": "Salin",
 "2. AI Providers & Offline Mode": "2. Penyedia AI & Mode Offline",
 "Studio downloads (Full HD Video, Video Trimmer, Instagram Reels, TikTok Clean, and Audio MP3) work with zero API keys. In AI Clipper, you can run completely offline with": "Unduhan Studio (Video Full HD, Video Trimmer, Instagram Reels, TikTok Clean, dan Audio MP3) berfungsi tanpa kunci API. Di AI Clipper, Anda dapat berjalan sepenuhnya offline dengan",
 "Local (No API Key)": "Lokal (Tanpa Kunci API)",
 "Auto (YouTube Captions First)": "Otomatis (Caption YouTube Diutamakan)",
 ", or add cloud keys in": ", atau tambahkan kunci cloud di",
 "using the key-link shortcut, hover info hints,": "gunakan pintasan tautan kunci, arahkan kursor ke petunjuk info,",
 "Test Connection": "Uji Koneksi",
 "Change Key": "Ganti Kunci",
 ", or Trash key removal:": ", atau penghapusan kunci lewat Tempat Sampah:",
 "Clip Analysis Provider:": "Penyedia Analisis Klip:",
 "Choose Auto, OpenAI-compatible (OpenAI, OpenRouter, custom base URLs with automatic chat model loading), Google Gemini, or Local (No API Key) offline scoring using captions, heatmap, and audio cues.": "Pilih Otomatis, kompatibel OpenAI (OpenAI, OpenRouter, URL basis kustom dengan pemuatan model chat otomatis), Google Gemini, atau penilaian offline Lokal (Tanpa Kunci API) menggunakan caption, heatmap, dan isyarat audio.",
 "Transcription Provider:": "Penyedia Transkripsi:",
 "Privacy Boundary:": "Batas Privasi:",
 "Video downloads and FFmpeg cuts run locally; cloud providers only receive transcripts (and audio when cloud transcription is used).": "Unduhan video dan pemotongan FFmpeg berjalan lokal; penyedia cloud hanya menerima transkrip (dan audio saat transkripsi cloud digunakan).",
 "3. YouTube Cookies (Bot & Age-Restricted Bypass)": "3. Cookie YouTube (Lewati Bot & Batasan Usia)",
 "System Status / cookies.txt": "Status Sistem / cookies.txt",
 "If YouTube prompts sign-in verification or 403 throttling on restricted videos, export your browser cookies via": "Jika YouTube meminta verifikasi masuk atau pembatasan 403 pada video terbatas, ekspor cookie browser Anda melalui",
 "Get cookies.txt LOCALLY": "Get cookies.txt LOCALLY",
 "and click": "lalu klik",
 "Change": "Ubah",
 "next to Cookies YouTube under": "di samping Cookie YouTube pada",
 "(or place": "(atau letakkan",
 "in the Luna root folder).": "di folder root Luna).",
 "4. GPU Acceleration & In-App Updates": "4. Akselerasi GPU & Pembaruan Dalam Aplikasi",
 "When Luna Studio re-encodes video frames, it automatically probes available hardware encoders (": "Saat Luna Studio menyandikan ulang frame video, aplikasi otomatis memeriksa encoder perangkat keras yang tersedia (",
 ") and falls back smoothly to multi-threaded": ") dan beralih dengan lancar ke multi-thread",
 ". Keep Luna updated anytime via": ". Perbarui Luna kapan saja melalui",
 "without overwriting your": "tanpa menimpa",
 ", cookies, or Workspace media.": ", cookie, atau media Workspace.",
 "5. Optional Extras (Local Faster-Whisper & MCP Server)": "5. Ekstra Opsional (Faster-Whisper Lokal & MCP Server)",
 "optional packages": "paket opsional",
 "is omitted from the default installer to keep downloads lightweight. Install": "dihilangkan dari penginstal default agar unduhan tetap ringan. Pasang",
 "inside your": "di dalam",
 "to enable offline transcription, or": "untuk mengaktifkan transkripsi offline, atau",
 "to expose Luna tools via": "untuk mengekspos alat Luna melalui",
 "D:\\Luna-Media\\": "D:\\Luna-Media\\",
 "(or local output\\ fallback)": "(atau fallback output\\ lokal)",
 "// Dedicated AI Short Clips workspaces": "// Ruang kerja khusus AI Short Clips",
 "// Scores, timestamps & workspace index": "// Skor, stempel waktu & indeks ruang kerja",
 "// Non-destructive Studio drafts": "// Draf Studio non-destruktif",
 "// Generated clip #1": "// Klip hasil #1",
 "// Generated clip #2": "// Klip hasil #2",
 "// Full YouTube videos, Trimmer batches & Studio *_edited.mp4": "// Video YouTube penuh, batch Trimmer & Studio *_edited.mp4",
 "// Instagram Reels videos": "// Video Instagram Reels",
 "// TikTok videos without a watermark": "// Video TikTok tanpa watermark",
 "// 320 kbps Audio MP3 workspaces": "// Ruang kerja Audio MP3 320 kbps",
 "Strict Workspace Isolation": "Isolasi Ruang Kerja Ketat",
 "Every workspace carries a clear type label (": "Setiap ruang kerja memiliki label tipe yang jelas (",
 "). When downloading into an existing workspace,": "). Saat mengunduh ke ruang kerja yang sudah ada,",
 "Use Existing": "Gunakan yang Ada",
 "shows only matching types and blocks cross-type merges so video, trimmer, and MP3 libraries stay clean.": "hanya menampilkan tipe yang cocok dan memblokir penggabungan lintas tipe sehingga pustaka video, trimmer, dan MP3 tetap rapi.",
 "always creates a new workspace.": "selalu membuat workspace baru.",
 "Open in Luna Studio": "Buka di Luna Studio",
 "Launch": "Luncurkan",
 "directly from YouTube Full Video, Instagram Reels, or TikTok MP4 workspaces, or": "langsung dari workspace YouTube Full Video, Instagram Reels, atau TikTok MP4, atau",
 "from AI Short Clips. Clicking": "dari AI Short Clips. Mengklik",
 "Export": "Ekspor",
 "saves a new": "menyimpan yang baru",
 "right inside the same workspace while leaving your original source file untouched.": "tepat di dalam workspace yang sama tanpa mengubah file sumber asli Anda.",
 "Use the three-dot menu on any workspace card to rename it inside": "Gunakan menu tiga titik pada kartu workspace mana pun untuk mengganti namanya di dalam",
 ", open it in Luna Studio, or select items for bulk actions without breaking file links.": ", membukanya di Luna Studio, atau memilih item untuk aksi massal tanpa merusak tautan file.",
 "Move Storage & Storage Breakdown": "Pindahkan Penyimpanan & Rincian Penyimpanan",
 "Change the active storage root anytime from": "Ubah root penyimpanan aktif kapan saja dari",
 "to relocate or migrate saved media. The interactive": "untuk memindahkan atau memigrasikan media tersimpan. Diagram interaktif",
 "Media Storage": "Penyimpanan Media",
 "donut chart shows exact usage across": "berbentuk donat menunjukkan penggunaan persis di seluruh",
 "Open Folder & Preview": "Buka Folder & Pratinjau",
 "Play MP4 clips or 320 kbps MP3s directly inside Workspace, download individual files or batch": "Putar klip MP4 atau MP3 320 kbps langsung di Workspace, unduh file individual atau batch",
 "archives, or open the workspace folder straight in your OS file explorer.": "arsip, atau buka folder workspace langsung di file explorer OS Anda.",
 "Batch Select & Safe Deletion": "Pilih Massal & Penghapusan Aman",
 "Why do I see the warning \"Invalid URL\"?": "Mengapa saya melihat peringatan \"URL Tidak Valid\"?",
 "Luna checks that the link uses": "Luna memeriksa bahwa tautan menggunakan",
 ", resolves to a public host, and comes from YouTube, Instagram, or TikTok. Check the link and try again.": ", mengarah ke host publik, dan berasal dari YouTube, Instagram, atau TikTok. Periksa tautan dan coba lagi.",
 "What if my computer does not have a D:\\ drive?": "Bagaimana jika komputer saya tidak memiliki drive D:\\?",
 "If the": "Jika",
 "drive is unavailable (or on macOS/Linux/Docker), Luna automatically uses the local": "drive tidak tersedia (atau di macOS/Linux/Docker), Luna otomatis menggunakan",
 "folder. You can move and migrate files anytime using Move Folder in Settings.": "folder lokal. Anda dapat memindahkan dan memigrasikan file kapan saja menggunakan Pindahkan Folder di Pengaturan.",
 "YouTube shows \"Sign in to confirm you're not a bot\"?": "YouTube menampilkan \"Masuk untuk mengonfirmasi bahwa Anda bukan bot\"?",
 "This happens when YouTube blocks an IP or requests account verification. Export your YouTube cookies with": "Ini terjadi saat YouTube memblokir IP atau meminta verifikasi akun. Ekspor cookie YouTube Anda dengan",
 "and upload the file directly in Settings (or save it as": "dan unggah file langsung di Pengaturan (atau simpan sebagai",
 "How do I configure an OpenAI-compatible API key?": "Bagaimana cara mengonfigurasi API key yang kompatibel dengan OpenAI?",
 "Create a key in your provider's dashboard, enter the base URL and API key in Settings, pick a chat model from the automatically loaded list, and verify with Test Connection. Keys are saved directly to": "Buat key di dashboard penyedia Anda, masukkan base URL dan API key di Pengaturan, pilih model chat dari daftar yang dimuat otomatis, lalu verifikasi dengan Test Connection. Key disimpan langsung ke",
 "Which AI Clipper framing mode should I choose?": "Mode framing AI Clipper mana yang harus saya pilih?",
 "Use": "Gunakan",
 "for fast static framing,": "untuk framing statis cepat,",
 "to follow 1 main speaker,": "untuk mengikuti 1 pembicara utama,",
 "(9:16) to stack 2 podcast/interview speakers top and bottom, or": "(9:16) untuk menumpuk 2 pembicara podcast/wawancara di atas dan bawah, atau",
 "(9:16) to place the streamer facecam on top and gameplay below.": "(9:16) untuk menempatkan facecam streamer di atas dan gameplay di bawah.",
 "Why does Studio show a \"Full render required\" confirmation popup?": "Mengapa Studio menampilkan popup konfirmasi \"Full render required\"?",
 "Simple cuts, background music, volume adjustments, and Smart Audio finish in seconds using lossless stream copy. When you enable pixel-level edits (": "Potongan sederhana, musik latar, penyesuaian volume, dan Smart Audio selesai dalam hitungan detik menggunakan lossless stream copy. Saat Anda mengaktifkan edit tingkat piksel (",
 "Adjust / Looks": "Sesuaikan / Tampilan",
 "Clip Speed / Speed Curve": "Kecepatan Klip / Kurva Kecepatan",
 "in AI Clipper), every frame must be re-encoded. The popup lists the exact active edits causing full rendering; original video quality is always preserved and GPU acceleration is used automatically.": "di AI Clipper), setiap frame harus dienkode ulang. Popup mencantumkan edit aktif persis yang menyebabkan render penuh; kualitas video asli selalu dipertahankan dan akselerasi GPU digunakan secara otomatis.",
 "Why can't I mix different formats into one workspace (or reuse an AI Clipper workspace)?": "Mengapa saya tidak bisa mencampur format berbeda ke dalam satu workspace (atau menggunakan ulang workspace AI Clipper)?",
 "Does muting the speaker icon in Studio remove audio from my exported video?": "Apakah membisukan ikon speaker di Studio menghapus audio dari video yang diekspor?",
 "button in the left Audio panel.": "tombol di panel Audio kiri.",
 "How do I switch between Dark/Light theme or Top/Side navigation?": "Bagaimana cara beralih antara tema Gelap/Terang atau navigasi Atas/Samping?",
 "Open": "Buka",
 "to switch between": "untuk beralih antara",
 "and": "dan",
 "navigation bar positions. In Side navigation, expand the left sidebar and click": "posisi bilah navigasi. Dalam navigasi Samping, perluas sidebar kiri dan klik",
 "at the bottom; both preferences persist automatically in": "di bagian bawah; kedua preferensi tersimpan otomatis di",
 "across reloads.": "setiap kali dimuat ulang.",
 "Why does Light mode hide my Studio Background preset?": "Mengapa mode Terang menyembunyikan preset Latar Studio saya?",
 "Settings sections": "Bagian Pengaturan",
 "Settings categories": "Kategori Pengaturan",
 "AI Providers": "Penyedia AI",
 "System Status": "Status Sistem",
 "Navigation": "Navigasi",
 "Studio Background": "Latar Studio",
 "Updates": "Pembaruan",
 "Configure API keys, models, and transcription.": "Konfigurasikan kunci API, model, dan transkripsi.",
 "Close Settings": "Tutup Pengaturan",
 "Clip analysis provider": "Penyedia analisis klip",
 "About Clip analysis provider": "Tentang penyedia analisis klip",
 "Auto chooses your configured cloud AI key first. Local (No API Key) ranks moments offline using captions, heatmap, and audio cues.": "Otomatis memilih kunci AI cloud yang Anda konfigurasikan terlebih dahulu. Local (Tanpa Kunci API) memberi peringkat momen secara offline menggunakan caption, heatmap, dan isyarat audio.",
 "Auto": "Otomatis",
 "Provider": "Penyedia",
 "OpenAI-compatible": "Kompatibel OpenAI",
 "Gemini": "Gemini",
 "Transcription provider": "Penyedia transkripsi",
 "About Transcription provider": "Tentang penyedia transkripsi",
 "Auto (YouTube Captions First) uses built-in YouTube captions for free first, then falls back to any configured speech-to-text key or Local Whisper.": "Otomatis (Caption YouTube Terlebih Dahulu) menggunakan caption bawaan YouTube secara gratis terlebih dahulu, lalu beralih ke kunci transkripsi ucapan ke teks yang dikonfigurasikan atau Local Whisper.",
 "YouTube Captions Only (Free)": "Hanya Caption YouTube (Gratis)",
 "Groq Whisper": "Groq Whisper",
 "ElevenLabs Scribe": "ElevenLabs Scribe",
 "Local Whisper": "Local Whisper",
 "Note:": "Catatan:",
 "Local (No API Key) is active. API keys are optional unless using AI Subtitle Translation in Studio.": "Local (Tanpa Kunci API) aktif. Kunci API bersifat opsional kecuali menggunakan Terjemahan Subtitel AI di Studio.",
 "Clip Title & Caption Language": "Bahasa Judul & Caption Klip",
 "About Clip Title and Caption Language": "Tentang Bahasa Judul dan Caption Klip",
 "Title & Caption Language": "Bahasa Judul & Caption",
 "Language for Cloud AI-generated clip titles and captions. Local Zero-API mode and video transcripts follow the video's original spoken language.": "Bahasa untuk judul dan caption klip yang dihasilkan AI Cloud. Mode Local Zero-API dan transkrip video mengikuti bahasa lisan asli video.",
 "Indonesian": "Indonesia",
 "Clip title and caption language": "Bahasa judul dan caption klip",
 "Language": "Bahasa",
 "English": "Inggris",
 "API Keys & Models": "Kunci API & Model",
 "Gemini API Key": "Kunci API Gemini",
 "About Gemini API Key": "Tentang Kunci API Gemini",
 "Model:": "Model:",
 "Save Key": "Simpan Kunci",
 "Enter your Gemini API key...": "Masukkan kunci API Gemini Anda...",
 "Show / Hide": "Tampilkan / Sembunyikan",
 "Delete Gemini API Key": "Hapus Kunci API Gemini",
 "Delete API key": "Hapus kunci API",
 "This API key is invalid or has not been entered.": "Kunci API ini tidak valid atau belum dimasukkan.",
 "Get your API key here at aistudio.google.com": "Dapatkan kunci API Anda di sini di aistudio.google.com",
 "Get your API key here at": "Dapatkan kunci API Anda di sini di",
 "aistudio.google.com": "aistudio.google.com",
 "Groq Cloud API Key": "Kunci API Groq Cloud",
 "About Groq Cloud API Key": "Tentang Kunci API Groq Cloud",
 "Enter your Groq API key...": "Masukkan kunci API Groq Anda...",
 "Delete Groq Cloud API Key": "Hapus Kunci API Groq Cloud",
 "Get your API key here at console.groq.com": "Dapatkan kunci API Anda di sini di console.groq.com",
 "console.groq.com": "console.groq.com",
 "ElevenLabs API Key": "Kunci API ElevenLabs",
 "About ElevenLabs API Key": "Tentang Kunci API ElevenLabs",
 "Enter your ElevenLabs API key...": "Masukkan kunci API ElevenLabs Anda...",
 "Delete ElevenLabs API Key": "Hapus Kunci API ElevenLabs",
 "Get your API key here at elevenlabs.io": "Dapatkan kunci API Anda di sini di elevenlabs.io",
 "elevenlabs.io": "elevenlabs.io",
 "OpenAI-compatible Base URL": "Base URL Kompatibel OpenAI",
 "About OpenAI-compatible Base URL": "Tentang Base URL Kompatibel OpenAI",
 "OpenAI-compatible Endpoint": "Endpoint Kompatibel OpenAI",
 "Custom Chat Completions base URL for OpenAI, OpenRouter, Ollama, or compatible servers.": "Base URL Chat Completions kustom untuk OpenAI, OpenRouter, Ollama, atau server yang kompatibel.",
 "https://api.openai.com/v1": "https://api.openai.com/v1",
 "OpenAI-compatible API Key": "Kunci API Kompatibel OpenAI",
 "About OpenAI-compatible API Key": "Tentang Kunci API Kompatibel OpenAI",
 "Enter your API key...": "Masukkan kunci API Anda...",
 "Delete OpenAI-compatible API Key": "Hapus Kunci API Kompatibel OpenAI",
 "OpenAI-compatible Model": "Model Kompatibel OpenAI",
 "Model": "Model",
 "Model name": "Nama model",
 "Custom model name": "Nama model kustom",
 "Workspace Directory": "Direktori Workspace",
 "Move Folder": "Pindahkan Folder",
 "Open Folder": "Buka Folder",
 "Example: D:\\Luna-Media": "Contoh: D:\\Luna-Media",
 "Directory not found or inaccessible.": "Direktori tidak ditemukan atau tidak dapat diakses.",
 "File Count:": "Jumlah File:",
 "0 files": "0 file",
 "Total Storage:": "Total Penyimpanan:",
 "Move Folder transfers saved media only.": "Pindahkan Folder hanya memindahkan media tersimpan.",
 "Media storage distribution": "Distribusi penyimpanan media",
 "Total storage": "Total penyimpanan",
 "Local Dependencies": "Dependensi Lokal",
 "Check": "Periksa",
 "FFmpeg & FFprobe": "FFmpeg & FFprobe",
 "Checking...": "Memeriksa...",
 "Loading...": "Memuat...",
 "yt-dlp Engine": "Mesin yt-dlp",
 "OpenCV Face Tracker": "Pelacak Wajah OpenCV",
 "Media Directory Access": "Akses Direktori Media",
 "Cookies YouTube": "Cookies YouTube",
 "(cookies.txt)": "(cookies.txt)",
 "Clear": "Hapus",
 "Checking": "Memeriksa",
 "Bar Position": "Posisi Bar",
 "Auto-saves on click": "Menyimpan otomatis saat diklik",
 "Navigation bar position": "Posisi bilah navigasi",
 "Backdrop Preset": "Preset Latar",
 "Light mode uses the clean Default Light backdrop automatically. Your Dark mode preset stays saved.": "Mode terang otomatis memakai latar Default Light yang bersih. Preset mode gelap Anda tetap tersimpan.",
 "Studio background preset": "Preset latar Studio",
 "Version": "Versi",
 "Check GitHub releases for the latest build.": "Periksa rilis GitHub untuk build terbaru.",
 "Check for Updates": "Periksa Pembaruan",
 "Choose Workspace": "Pilih Workspace",
 "Cancel / Close": "Batal / Tutup",
 "Create New": "Buat Baru",
 "New Workspace Name": "Nama Workspace Baru",
 "Video title or any name": "Judul video atau nama apa saja",
 "This name already exists in Workspace. New files will be added to that workspace.": "Nama ini sudah ada di Workspace. File baru akan ditambahkan ke workspace tersebut.",
 "Defaults to the video title, and you can type any name. A new folder will be created for this download in Workspace.": "Otomatis menggunakan judul video, dan Anda bisa mengetik nama apa pun. Folder baru akan dibuat untuk unduhan ini di Workspace.",
 "Select a Matching Workspace": "Pilih Workspace yang Cocok",
 "Select a workspace...": "Pilih workspace...",
 "0 file": "0 file",
 "Only workspaces matching this format are shown. New files will be added to the selected workspace.": "Hanya workspace yang cocok dengan format ini yang ditampilkan. File baru akan ditambahkan ke workspace yang dipilih.",
 "Target Pipeline": "Pipeline Target",
 "AI Shorts 9:16": "AI Shorts 9:16",
 "Only process videos you have the rights to use. AI Clip sends the audio or transcript to the providers chosen in Settings.": "Hanya proses video yang Anda berhak gunakan. AI Clip mengirim audio atau transkrip ke penyedia yang dipilih di Pengaturan.",
 "Start": "Mulai",
 "Clip Options": "Opsi Klip",
 "Close options": "Tutup opsi",
 "Moment Focus": "Fokus Momen",
 "Optional topic or cue, e.g. funny reaction or plot twist": "Topik atau petunjuk opsional, misalnya reaksi lucu atau plot twist",
 "Clip Duration": "Durasi Klip",
 "About Clip Duration": "Tentang Durasi Klip",
 "Auto targets 40-55s viral moments. Custom sets 35-90s (min 5s gap), with +8s soft grace so sentences finish cleanly.": "Target otomatis momen viral 40-55 dtk. Set kustom 35-90 dtk (jeda min 5 dtk), dengan tenggang lunak +8 dtk agar kalimat selesai dengan rapi.",
 "Clip Duration Mode": "Mode Durasi Klip",
 "40-55s target (+8s grace)": "Target 40-55 dtk (+8 dtk tenggang)",
 "Min": "Min",
 "Max": "Maks",
 "Fast Partial": "Parsial Cepat",
 "About Fast Partial": "Tentang Parsial Cepat",
 "For YouTube videos longer than 10 minutes, Luna reads the transcript first and downloads only the chosen clip sections instead of the full video.": "Untuk video YouTube lebih dari 10 menit, Luna membaca transkrip terlebih dahulu dan hanya mengunduh bagian klip yang dipilih, bukan video penuh.",
 "Toggle Fast Partial": "Alihkan Parsial Cepat",
 "Fetch only chosen clip sections": "Ambil hanya bagian klip yang dipilih",
 "Clean output without baked captions": "Output bersih tanpa caption yang tertanam",
 "Save": "Simpan",
 "New Name": "Nama Baru",
 "Delete this item?": "Hapus item ini?",
 "Are you sure you want to delete this file? This action cannot be undone.": "Yakin ingin menghapus file ini? Tindakan ini tidak dapat dibatalkan.",
 "Delete": "Hapus",
 "Invalid URL": "URL Tidak Valid",
 "The video link is invalid. Make sure it starts with https:// and comes from YouTube, Instagram, or TikTok.": "Tautan video tidak valid. Pastikan dimulai dengan https:// dan berasal dari YouTube, Instagram, atau TikTok.",
 "OK": "OK",
 "Confirmation": "Konfirmasi",
 "Description": "Deskripsi",
 "Continue": "Lanjutkan",
 "Update Available": "Pembaruan Tersedia",
 "A newer version of Luna is ready to install.": "Versi Luna yang lebih baru siap dipasang.",
 "Close update dialog": "Tutup dialog pembaruan",
 "Update version": "Versi pembaruan",
 "View details": "Lihat detail",
 "View release on GitHub": "Lihat rilis di GitHub",
 "Later": "Nanti",
 "Update": "Perbarui",
 "Open in Studio": "Buka di Studio",
 "Select": "Pilih",
 "Rename": "Ganti nama",
 "Selected items": "Item terpilih",
 "0 selected": "0 dipilih",
 "Select all": "Pilih semua",
 "Cancel selection": "Batalkan pilihan",
 "Notifications": "Notifikasi",
 "Download MP4": "Unduh MP4",
 "Audio": "Audio",
 "Add Music": "Tambah Musik",
 "Extract from Video": "Ekstrak dari Video",
 "Full size preview": "Pratinjau ukuran penuh",
 "Play or pause": "Putar atau jeda",
 "Mute or unmute preview speaker": "Bisukan atau nyalakan suara pratinjau",
 "Edit Subtitle": "Sunting Subjudul",
 "Edit current subtitle line...": "Sunting baris subjudul saat ini...",
 "Subtitle": "Subjudul",
 "Caption": "Caption",
 "Basic": "Dasar",
 "Speed": "Kecepatan",
 "Audio Clip": "Klip Audio",
 "Video": "Video",
 "Style": "Gaya",
 "Toggle subtitles": "Alihkan subjudul",
 "This video already has embedded captions. Keep Style turned off to avoid overlapping subtitles.": "Video ini sudah memiliki caption tersemat. Biarkan Gaya nonaktif agar subjudul tidak tumpang tindih.",
 "Current Line": "Baris Saat Ini",
 "Click subtitle on video or type line here...": "Klik subjudul di video atau ketik baris di sini...",
 "Size": "Ukuran",
 "Reset": "Atur ulang",
 "Small": "Kecil",
 "Medium": "Sedang",
 "Large": "Besar",
 "Scale": "Skala",
 "Position": "Posisi",
 "Bottom": "Bawah",
 "Middle": "Tengah",
 "Translate": "Terjemahkan",
 "Undo": "Urungkan",
 "Malay": "Melayu",
 "Japanese": "Jepang",
 "Korean": "Korea",
 "Target subtitle language": "Bahasa target subtitle",
 "0 chars": "0 karakter",
 "Write or customize clip caption...": "Tulis atau sesuaikan caption klip...",
 "Edit caption": "Edit caption",
 "Copy caption": "Salin caption",
 "Title": "Judul",
 "Clip hook or title...": "Hook atau judul klip...",
 "Hashtags": "Hashtag",
 "#topic #shorts": "#topic #shorts",
 "Copy Caption + Hashtags": "Salin Caption + Hashtag",
 "Aspect Ratio": "Rasio Aspek",
 "Ori": "Orientasi",
 "Center": "Tengah",
 "Unlocked": "Tidak terkunci",
 "Focus X": "Fokus X",
 "Drag the bright crop box over the preview to reframe.": "Seret kotak pangkas terang di pratinjau untuk membingkai ulang.",
 "Volume": "Volume",
 "Normalize": "Normalisasi",
 "-14 LUFS loudness": "Kenyaringan -14 LUFS",
 "Denoise": "Redam Derau",
 "Reduce mic & room noise": "Kurangi derau mikrofon & ruangan",
 "Auto-Duck": "Auto-Duck",
 "Lower music while speaking": "Turunkan musik saat berbicara",
 "Normal": "Normal",
 "Clip Speed": "Kecepatan Klip",
 "Block Duration": "Durasi Blok",
 "None": "Tidak Ada",
 "Dip": "Redup",
 "Pulse": "Denyut",
 "Fast In": "Masuk Cepat",
 "Drag points up/down for speed and left/right for timing.": "Tarik titik ke atas/bawah untuk kecepatan dan ke kiri/kanan untuk waktu.",
 "Look": "Tampilan",
 "Natural": "Alami",
 "Warm": "Hangat",
 "Crisp": "Jernih",
 "Cinema": "Sinema",
 "Vivid": "Hidup",
 "B&W": "Hitam Putih",
 "Brightness": "Kecerahan",
 "Exposure": "Eksposur",
 "Contrast": "Kontras",
 "Saturation": "Saturasi",
 "Warmth": "Kehangatan",
 "Sharpness": "Ketajaman",
 "Vignette": "Vinyet",
 "Previous keyframe": "Keyframe sebelumnya",
 "Add keyframe": "Tambah keyframe",
 "Next keyframe": "Keyframe berikutnya",
 "0 pts": "0 poin",
 "Fade": "Fade",
 "Fade In": "Fade In",
 "Fade Out": "Fade Out",
 "Duplicate audio": "Duplikat audio",
 "Split audio": "Pisahkan audio",
 "Select song section": "Pilih bagian lagu",
 "Clear keyframes": "Hapus keyframe",
 "Delete audio": "Hapus audio",
 "Redo": "Ulangi",
 "Split clip at playhead": "Pisahkan klip di playhead",
 "Trim left of playhead": "Pangkas kiri playhead",
 "Trim right of playhead": "Pangkas kanan playhead",
 "Ripple delete selected block": "Hapus blok terpilih dengan ripple",
 "Speed and curve": "Kecepatan dan kurva",
 "Start or previous video": "Mulai atau video sebelumnya",
 "Back 5 seconds": "Mundur 5 detik",
 "Forward 5 seconds": "Maju 5 detik",
 "Next video": "Video berikutnya",
 "Zoom out timeline": "Perkecil timeline",
 "Timeline zoom": "Zoom timeline",
 "Zoom in timeline": "Perbesar timeline",
 "Reset timeline zoom": "Atur ulang zoom timeline",
 "Fit timeline to content": "Sesuaikan timeline dengan konten",
 "Toggle magnetic snapping": "Alihkan snap magnetik",
 "Music options": "Opsi musik",
 "Select music section": "Pilih bagian musik",
 "Remove music": "Hapus musik",
 "Preview selected part": "Pratinjau bagian terpilih",
 "Music Volume": "Volume Musik",
 "Done": "Selesai",
 "Full render required": "Render penuh diperlukan",
 "Visual edits require re-encoding every frame, so this will take longer than instant copy. Original quality is preserved.": "Edit visual memerlukan pengodean ulang setiap frame, jadi ini akan lebih lama daripada salin instan. Kualitas asli tetap terjaga.",
 "Active edits": "Edit aktif",
 "Saved": "Tersimpan",
 "Preparing...": "Menyiapkan...",
 "Upload": "Unggah",
 "Preview": "Pratinjau",
 "Clip": "Klip",
 "Clips": "Klip",
 "Quality": "Kualitas",
 "Key": "Kunci",
 "Batch": "Kumpulan",
 "Processing": "Memproses",
 "Failed": "Gagal",
 "Downloads": "Unduhan",
 "Retry": "Coba lagi",
 "Search": "Cari",
 "No results": "Tidak ada hasil",
 "Loading": "Memuat",
 "Close": "Tutup",
 "Stop": "Henti",
 "Queue": "Antrean",
 "Success": "Berhasil",
 "Error": "Kesalahan",
 "Warning": "Peringatan",
 "Name": "Nama",
 "Duration": "Durasi",
 "Score": "Skor",
 "No built-in transcript available": "Tidak ada transkrip bawaan",
 "Delete API key?": "Hapus kunci API?",
 "Processing failed": "Pemrosesan gagal",
 "Generate": "Hasilkan",
 "Checking transcript...": "Memeriksa transkrip...",
 "Full Frame": "Bingkai Penuh",
 "Unavailable": "Tidak tersedia",
 "Link unavailable": "Tautan tidak tersedia",
 "Saving...": "Menyimpan...",
 "Waiting": "Menunggu",
 "Available": "Tersedia",
 "Transcribing...": "Mentranskripsikan...",
 "Complete": "Selesai",
 "Downloading source video": "Mengunduh video sumber",
 "Checking transcript": "Memeriksa transkrip",
 "Checking for auto-captions or official subtitles": "Memeriksa takarir otomatis atau subtitel resmi",
 "Official transcript found": "Transkrip resmi ditemukan",
 "Built-in transcript extracted": "Transkrip bawaan diekstrak",
 "Audio transcription": "Transkripsi audio",
 "Viral Potential & Hook Analysis": "Analisis Potensi Viral & Hook",
 "Finding the strongest moments": "Menemukan momen terkuat",
 "Downloading selected clip sections": "Mengunduh bagian klip yang dipilih",
 "Saving to Workspace": "Menyimpan ke Workspace",
 "Adding clips to the selected workspace": "Menambahkan klip ke Workspace yang dipilih",
 "Clip generation complete": "Pembuatan klip selesai",
 "Clips are ready to post": "Klip siap diunggah",
 "Preparing download": "Menyiapkan unduhan",
 "Connecting to the media source": "Menghubungkan ke sumber media",
 "Trimming video segments": "Memotong segmen video",
 "Trimming timestamps with FFmpeg": "Memotong timestamp dengan FFmpeg",
 "Re-encoding video": "Mengenkode ulang video",
 "Re-encoding to the requested ratio and frame rate before saving": "Mengenkode ulang ke rasio dan laju frame yang diminta sebelum menyimpan",
 "Finishing processing and organizing media": "Menyelesaikan pemrosesan dan mengatur media",
 "Download complete": "Unduhan selesai",
 "Files are saved and ready to play or download": "File telah disimpan dan siap diputar atau diunduh",
 "No files were produced. Check the job log and try again.": "Tidak ada file yang dihasilkan. Periksa log pekerjaan dan coba lagi.",
 "Loading models...": "Memuat model...",
 "Could not load models": "Tidak dapat memuat model",
 "Ready": "Siap",
 "No YT Login": "Belum Login YT",
 "Expired": "Kedaluwarsa",
 "Invalid": "Tidak valid",
 "Optional": "Opsional",
 "Not found": "Tidak ditemukan",
 "Empty Category": "Kategori Kosong",
 "No projects match this filter yet.": "Belum ada proyek yang cocok dengan filter ini.",
 "Delete this workspace?": "Hapus workspace ini?",
 "Deleting...": "Menghapus...",
 "Delete this file?": "Hapus file ini?",
 "Up to date on latest release.": "Sudah menggunakan rilis terbaru.",
 "API key is saved. Use Test Connection to check it, or Change Key to replace it.": "Kunci API tersimpan. Gunakan Uji Koneksi untuk memeriksanya, atau Ubah Kunci untuk menggantinya.",
 "Key verified. Click Save Key below to apply.": "Kunci terverifikasi. Klik Simpan Kunci di bawah untuk menerapkan.",
 "Key verified. Click Save Key to apply.": "Kunci terverifikasi. Klik Simpan Kunci untuk menerapkan.",
 "Click Test Connection to verify before saving.": "Klik Uji Koneksi untuk memverifikasi sebelum menyimpan.",
 "Ingest Video": "Impor Video",
 "Video and audio streams": "Stream video dan audio",
 "Demux audio and video streams": "Pisahkan aliran audio dan video",
 "Searching for auto-captions and official subtitles": "Mencari takarir otomatis dan subtitel resmi",
 "Reading subtitle timestamps": "Membaca stempel waktu subtitel",
 "Speech-to-text fallback": "Cadangan konversi ucapan ke teks",
 "Groq, Gemini, ElevenLabs or local Faster-Whisper": "Groq, Gemini, ElevenLabs, atau Faster-Whisper lokal",
 "Viral potential and retention score": "Skor potensi viral dan retensi",
 "Vertical framing and hook detection": "Pembingkaian vertikal dan deteksi hook",
 "Render Vertical Clips": "Render Klip Vertikal",
 "Hardware encoder when available": "Encoder perangkat keras jika tersedia",
 "Multi-clip MP4 encoding": "Pengodean MP4 multi-klip",
 "Downloading Video 1080p": "Mengunduh Video 1080p",
 "High-speed video and audio stream": "Stream video dan audio berkecepatan tinggi",
 "Lossless merge into MP4": "Penggabungan lossless ke MP4",
 "Adding to the local storage catalog": "Menambahkan ke katalog penyimpanan lokal",
 "Files are ready to play or download": "File siap diputar atau diunduh",
 "Downloading source audio": "Mengunduh audio sumber",
 "Extracting full-resolution audio": "Mengekstrak audio resolusi penuh",
 "Normalizing stereo channels": "Menormalkan kanal stereo",
 "Convert to 320 kbps MP3 & Save": "Konversi ke MP3 320 kbps & Simpan",
 "High-quality FFmpeg LAME encoding": "Encoding FFmpeg LAME berkualitas tinggi",
 "Saving to the local Workspace": "Menyimpan ke Workspace lokal",
 "Validating clip time range": "Memvalidasi rentang waktu klip",
 "Hardware-accelerated segment extraction": "Ekstraksi segmen dengan akselerasi perangkat keras",
 "Adding the trimmed video to the library": "Menambahkan video yang dipotong ke pustaka",
 "File is ready to share": "File siap dibagikan",
 "Downloading Instagram Reels": "Mengunduh Instagram Reels",
 "Download video without a watermark": "Unduh video tanpa watermark",
 "Verifying MP4 stream integrity": "Memverifikasi integritas stream MP4",
 "Saving to the Instagram folder": "Menyimpan ke folder Instagram",
 "File is ready for offline viewing": "File siap ditonton offline",
 "Bypass lapisan watermark TikTok": "Lewati lapisan watermark TikTok",
 "Mux into a full-resolution MP4 container": "Mux ke container MP4 resolusi penuh",
 "Saving to the TikTok folder": "Menyimpan ke folder TikTok",
 "File is ready to use": "File siap digunakan",
 "Normalizing dynamics and volume": "Menormalkan dinamika dan volume",
 "Encoding FFmpeg LAME 320kbps": "Encoding FFmpeg LAME 320kbps",
 "Go to Settings": "Buka Pengaturan",
 "YouTube Full Video": "Video Lengkap YouTube",
 "TikTok Video": "Video TikTok",
 "YouTube Video": "Video YouTube",
 "Other Media": "Media Lain",
 "Engine": "Mesin",
 "Crop Ratio": "Rasio Potong",
 "Segments": "Segmen",
 "Transcribe": "Transkripsi",
 "Ranking": "Peringkat",
 "Dismiss": "Tutup",
 "Update now": "Perbarui sekarang",
 "Loading video title...": "Memuat judul video...",
 "Loading media title...": "Memuat judul media...",
 "Loading Reels title...": "Memuat judul Reels...",
 "API key required": "Kunci API diperlukan",
 "Save changes?": "Simpan perubahan?",
 "Update complete": "Pembaruan selesai",
 "Restart pending": "Menunggu mulai ulang",
 "Updating Luna": "Memperbarui Luna",
 "Update failed": "Pembaruan gagal",
 "Translating...": "Menerjemahkan...",
 "Speed Curve": "Kurva Kecepatan",
 "Audio MP3 Mode": "Mode Audio MP3",
 "Play Audio": "Putar Audio",
 "yt-dlp Audio": "Audio yt-dlp",
 "Fetch Audio Track": "Ambil Trek Audio",
 "FFmpeg Transcode": "Transkode FFmpeg",
 "320 kbps MP3": "320 kbps MP3",
 "05-Audio-MP3": "05-Audio-MP3",
 "MP3 + meta.json": "MP3 + meta.json",
 "YouTube URL": "URL YouTube",
 "Framing & Options": "Pembingkaian & Opsi",
 "AI Studio": "AI Studio",
 "Download .ZIP": "Unduh .ZIP",
 "Clipper Canvas": "Clipper Canvas",
 "yt-dlp + Fast Partial": "yt-dlp + Parsial Cepat",
 "Transcription": "Transkripsi",
 "Ranking + FFmpeg": "Peringkat + FFmpeg",
 "01-AI-Clips": "01-AI-Clips",
 "Clean Clips + Sidecars": "Klip Bersih + Sidecar",
 "Quality, Ratio & FPS": "Kualitas, Rasio & FPS",
 "Preview & Folder": "Pratinjau & Folder",
 "yt-dlp Mux": "Mux yt-dlp",
 "FFmpeg Format": "Format FFmpeg",
 "02-YouTube-Full": "02-YouTube-Full",
 "MP4 + meta.json": "MP4 + meta.json",
 "Best Audio Track": "Trek Audio Terbaik",
 "Preview Clips": "Pratinjau Klip",
 "yt-dlp Source": "Sumber yt-dlp",
 "Up to 1080p MP4": "Hingga 1080p MP4",
 "FFmpeg Trimmer": "Pemangkas FFmpeg",
 "Exact Timecodes": "Timecode Persis",
 "Ratio Crop": "Pangkas Rasio",
 "Clips + meta.json": "Klip + meta.json",
 "Reels URL": "URL Reels",
 "Start Download": "Mulai Unduh",
 "URL Validator": "Validator URL",
 "HTTPS Public Check": "Cek Publik HTTPS",
 "yt-dlp Reels": "Reels yt-dlp",
 "Full Quality MP4": "MP4 Kualitas Penuh",
 "03-Instagram-Reels": "03-Instagram-Reels",
 "TikTok URL": "URL TikTok",
 "oEmbed Preview": "Pratinjau oEmbed",
 "Host & Link Check": "Cek Host & Tautan",
 "yt-dlp Clean": "yt-dlp Bersih",
 "No Watermark MP4": "MP4 Tanpa Watermark",
 "04-TikTok-Clean": "04-TikTok-Clean",
 "Instagram Reels Workflow": "Alur Kerja Instagram Reels",
 "TikTok Workflow": "Alur Kerja TikTok",
 "FAQ & Troubleshooting": "FAQ & Pemecahan Masalah",
 "Validate Link & Extract Source Audio Track": "Validasi Tautan & Ekstrak Trek Audio Sumber",
 "Transcode to 320 kbps High-Bitrate MP3": "Transkode ke MP3 320 kbps Bitrate Tinggi",
 "Save to 05-Audio-MP3 & Workspace": "Simpan ke 05-Audio-MP3 & Workspace",
 "Input URL & Framing Configuration": "Masukkan URL & Konfigurasi Pembingkaian",
 "Fast Partial Ingest & Transcript": "Ingest Parsial Cepat & Transkrip",
 "Moment Scoring, Reframing & Rendering": "Penilaian Momen, Pembingkaian Ulang & Rendering",
 "Save to Workspace & AI Clipper Studio": "Simpan ke Workspace & AI Clipper Studio",
 "Input URL & Format Options": "Masukkan URL & Opsi Format",
 "Download, Mux & Conditional Crop": "Unduh, Mux & Pangkas Bersyarat",
 "Save to Workspace & Edit in Full Video Studio": "Simpan ke Workspace & Edit di Full Video Studio",
 "Input YouTube Link": "Masukkan Tautan YouTube",
 "Fetch Audio Stream & Transcode 320 kbps MP3": "Ambil Stream Audio & Transkode MP3 320 kbps",
 "Input Link & Exact Timestamp Ranges": "Masukkan Tautan & Rentang Timestamp Tepat",
 "Download Source Once & Cut Every Segment": "Unduh Sumber Sekali & Potong Setiap Segmen",
 "Save Trimmed Clips to 02-YouTube-Full & .ZIP": "Simpan Klip Terpangkas ke 02-YouTube-Full & .ZIP",
 "Input & Validate Instagram Reels URL": "Masukkan & Validasi URL Instagram Reels",
 "Fetch Full-Quality Reels MP4 Stream": "Ambil Stream MP4 Reels Kualitas Penuh",
 "Save to 03-Instagram-Reels & Edit in Studio": "Simpan ke 03-Instagram-Reels & Edit di Studio",
 "Input Link, Validate & Preview Metadata": "Masukkan Tautan, Validasi & Pratinjau Metadata",
 "Download Clean Watermark-Free MP4": "Unduh MP4 Bersih Tanpa Watermark",
 "Save to 04-TikTok-Clean & Edit in Studio": "Simpan ke 04-TikTok-Clean & Edit di Studio",
 "This YouTube video has no official transcript. AI audio transcription will take longer. Continue?": "Video YouTube ini tidak memiliki transkrip resmi. Transkripsi audio dengan AI akan lebih lama. Lanjutkan?"
};
  const ATRIBUT = ['placeholder', 'title', 'aria-label', 'alt'];
  const dilewati = new Set(['SCRIPT', 'STYLE', 'CODE', 'PRE', 'TEXTAREA']);
  const asliTeks = new WeakMap();
  const asliAttr = new WeakMap();
  const ubahSendiri = new WeakSet();
  const ubahAttr = new WeakMap();
  function tandaiAttr(el, a) { let set = ubahAttr.get(el); if (!set) { set = new Set(); ubahAttr.set(el, set); } set.add(a); }
  function hapusTandaAttr(el, a) { const set = ubahAttr.get(el); if (set && set.has(a)) { set.delete(a); return true; } return false; }
  const query = new URLSearchParams(location.search).get('lang');
  let bahasa = query || localStorage.getItem('luna_bahasa') || 'id';
  if (query) localStorage.setItem('luna_bahasa', query);

  function arti(k) {
    return Object.prototype.hasOwnProperty.call(KAMUS, k) ? KAMUS[k] : null;
  }

  function teksNode(node) {
    const induk = node.parentElement;
    if (!induk || dilewati.has(induk.tagName)) return;
    if (!asliTeks.has(node)) asliTeks.set(node, node.nodeValue);
    const asli = asliTeks.get(node);
    const k = asli.trim();
    const v = arti(k);
    if (bahasa === 'id' && v && v !== k) {
      const baru = asli.replace(k, v);
      if (node.nodeValue !== baru) { node.nodeValue = baru; ubahSendiri.add(node); }
    } else if (bahasa === 'en' && node.nodeValue !== asli) {
      node.nodeValue = asli;
      ubahSendiri.add(node);
    }
  }

  function atributNode(el, a) {
    let peta = asliAttr.get(el);
    if (!peta) { peta = new Map(); asliAttr.set(el, peta); }
    if (!peta.has(a)) peta.set(a, el.getAttribute(a));
    const asli = peta.get(a);
    if (!asli) return;
    const k = asli.trim();
    const v = arti(k);
    if (bahasa === 'id' && v && v !== k) {
      const baru = asli.replace(k, v);
      if (el.getAttribute(a) !== baru) { el.setAttribute(a, baru); tandaiAttr(el, a); }
    } else if (bahasa === 'en' && el.getAttribute(a) !== asli) {
      el.setAttribute(a, asli);
      tandaiAttr(el, a);
    }
  }

  function jalankan(root) {
    const dasar = root || document.body;
    if (!dasar) return;
    const walker = document.createTreeWalker(dasar, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = walker.nextNode())) teksNode(n);
    const els = dasar.querySelectorAll ? dasar.querySelectorAll('*') : [];
    for (const el of els) {
      if (dilewati.has(el.tagName)) continue;
      for (const a of ATRIBUT) if (el.hasAttribute(a)) atributNode(el, a);
    }
  }

  function judul() {
    const root = document.documentElement;
    const asli = root.getAttribute('data-judul-asli') || document.title;
    root.setAttribute('data-judul-asli', asli);
    const k = asli.trim();
    document.title = bahasa === 'id' ? (arti(k) || asli) : asli;
  }

  function tombol() {
    if (!document.getElementById('settingsModalHeading')) return;
    let b = document.getElementById('luna-bahasa-btn');
    if (!b) {
      b = document.createElement('button');
      b.id = 'luna-bahasa-btn';
      b.type = 'button';
      b.title = 'Ganti bahasa / Change language';
      const induk = document.getElementById('settingsModalHeading')?.parentElement || document.body;
      Object.assign(b.style, {
        marginLeft: '8px', padding: '4px 8px', borderRadius: '8px',
        border: '1px solid rgba(255,255,255,.2)', background: 'rgba(255,255,255,.08)',
        color: '#fff', fontSize: '12px', cursor: 'pointer'
      });
      b.addEventListener('click', () => {
        bahasa = bahasa === 'id' ? 'en' : 'id';
        localStorage.setItem('luna_bahasa', bahasa);
        b.textContent = bahasa === 'id' ? 'ID' : 'EN';
        judul();
        jalankan();
      });
      induk.appendChild(b);
    }
    b.textContent = bahasa === 'id' ? 'Bahasa: ID' : 'Language: EN';
  }

  function mulai() { judul(); tombol(); jalankan(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mulai);
  else mulai();

  const amati = new MutationObserver((muts) => {
    if (bahasa !== 'id') return;
    for (const m of muts) {
      if (m.type === 'characterData') {
        if (ubahSendiri.has(m.target)) { ubahSendiri.delete(m.target); continue; }
        asliTeks.delete(m.target);
        teksNode(m.target);
      } else if (m.type === 'attributes' && m.attributeName) {
        if (hapusTandaAttr(m.target, m.attributeName)) continue;
        const peta = asliAttr.get(m.target);
        if (peta) peta.delete(m.attributeName);
        atributNode(m.target, m.attributeName);
      } else if (m.type === 'childList') {
        m.addedNodes.forEach((n) => {
          if (n.nodeType === 3) teksNode(n);
          else if (n.nodeType === 1) jalankan(n);
        });
      }
    }
  });
  amati.observe(document.documentElement, {
    childList: true, subtree: true, characterData: true,
    attributes: true, attributeFilter: ATRIBUT,
  });

  // Panel bantuan cookies (fitur fork arieprh)
  (() => {
    if (!document.getElementById('settingsModalHeading')) return;
    const btn = document.createElement('button');
    btn.id = 'luna-cookies-btn';
    btn.type = 'button';
    btn.title = 'Bantuan cookies YouTube';
    btn.textContent = 'Cookies';
    const induk = document.getElementById('settingsModalHeading')?.parentElement || document.body;
    Object.assign(btn.style, {
      marginLeft: '8px', padding: '4px 8px', borderRadius: '8px',
      border: '1px solid rgba(255,255,255,.2)', background: 'rgba(255,255,255,.08)',
      color: '#fff', fontSize: '12px', cursor: 'pointer'
    });

    const panel = document.createElement('div');
    panel.id = 'luna-cookies-panel';
    panel.style.cssText = 'position:fixed;right:8px;bottom:60px;z-index:999999;width:330px;max-width:calc(100vw - 28px);padding:14px;border-radius:12px;background:#111a2b;color:#e5e7eb;border:1px solid rgba(255,255,255,.18);box-shadow:0 18px 50px rgba(0,0,0,.5);font-size:13px;display:none';
    panel.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
        <b>Cookies YouTube (18+)</b>
        <button type="button" id="luna-cookies-close" style="background:none;border:0;color:#9ca3af;cursor:pointer">Tutup</button>
      </div>
      <div style="display:flex;gap:8px;margin-bottom:8px">
        <select id="luna-cookies-browser" style="flex:1;background:#191919;color:#e5e5e5;border:1px solid rgba(255,255,255,.08);border-radius:8px;padding:6px;font-size:12px">
          <option value="edge">Edge</option><option value="chrome">Chrome</option>
          <option value="brave">Brave</option><option value="firefox">Firefox</option>
        </select>
        <button type="button" id="luna-cookies-auto" style="background:#232323;color:#d4d4d4;border:1px solid rgba(255,255,255,.08);border-radius:8px;padding:6px 10px;cursor:pointer;font-size:12px">Coba otomatis</button>
      </div>
      <input id="luna-cookies-profile" placeholder="Path profil browser (opsional)" style="width:100%;box-sizing:border-box;margin-bottom:8px;background:#191919;color:#e5e5e5;border:1px solid rgba(255,255,255,.08);border-radius:8px;padding:7px;font-size:11px">
      <textarea id="luna-cookies-text" rows="5" placeholder="Tempel cookies.txt (Netscape) atau JSON dari ekstensi browser..." style="width:100%;box-sizing:border-box;background:#191919;color:#e5e5e5;border:1px solid rgba(255,255,255,.08);border-radius:8px;padding:8px;font-size:11px"></textarea>
      <div style="display:flex;gap:8px;margin-top:8px">
        <button type="button" id="luna-cookies-save" style="flex:1;background:#e5e5e5;color:#111;border:0;border-radius:8px;padding:7px;cursor:pointer;font-size:12px">Simpan cookies</button>
        <button type="button" id="luna-cookies-login" style="background:#232323;color:#93c5fd;border:1px solid rgba(255,255,255,.08);border-radius:8px;padding:7px;cursor:pointer;font-size:12px">Buka YouTube</button>
      </div>
      <div id="luna-cookies-status" style="margin-top:9px;color:#9ca3af;font-size:12px;line-height:1.4"></div>
      <div style="margin-top:8px;color:#6b7280;font-size:11px">Ekspor cookies dari ekstensi (Netscape/JSON), lalu tempel di atas.</div>
    `;

    function statusTeks(teks, ok) {
      const el = panel.querySelector('#luna-cookies-status');
      el.textContent = teks;
      el.style.color = ok ? '#6ee7b7' : '#fca5a5';
    }

    function kirim(url, body) {
      statusTeks('Memproses...', true);
      fetch(url, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      }).then(r => r.json()).then(d => statusTeks(d.message || (d.ok ? 'Berhasil.' : 'Gagal.'), !!d.ok))
        .catch(e => statusTeks('Gagal menghubungi Luna: ' + e.message, false));
    }

    function pasang() {
      if (document.getElementById('luna-cookies-btn')) return;
      induk.appendChild(btn);
      document.body.appendChild(panel);
      panel.querySelector('#luna-cookies-close').onclick = () => { panel.style.display = 'none'; };
      panel.querySelector('#luna-cookies-auto').onclick = () =>
        kirim('/api/settings/cookies-from-browser', {
          browser: panel.querySelector('#luna-cookies-browser').value,
          profile: panel.querySelector('#luna-cookies-profile').value
        });
      panel.querySelector('#luna-cookies-save').onclick = () =>
        kirim('/api/settings/cookies-text', { text: panel.querySelector('#luna-cookies-text').value });
      panel.querySelector('#luna-cookies-login').onclick = () => window.open('https://www.youtube.com/', '_blank');
      btn.onclick = () => {
        panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
        if (panel.style.display === 'block') Object.assign(panel.style, { left: '50%', top: '50%', transform: 'translate(-50%,-50%)', right: 'auto', bottom: 'auto' });
      };
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pasang);
    else pasang();
  })();


  // Editor overlay Studio (fork arieprh): logo + teks, alur seperti Add Music
  (() => {
    const cocok = location.pathname.match(/\/studio\/([^/]+)/);
    if (!cocok) return;
    const pid = decodeURIComponent(cocok[1]);
    let layers = [];
    let aktif = -1;
    const indek = () => aktif >= 0 ? aktif : (layers.length === 1 ? 0 : -1);
    const api = (path, opt) => fetch(path, opt).then(r => r.json());

    function tombolLabel(id, teks, onPilih) {
      const musik = document.getElementById('customAudioLabel');
      if (!musik || document.getElementById(id)) return;
      const label = musik.parentElement.cloneNode(true);
      label.querySelector('[data-lucide="music"]')?.setAttribute('data-lucide', 'image');
      const span = label.querySelector('#customAudioLabel');
      if (span) { span.id = id + 'Label'; span.textContent = teks; }
      const input = label.querySelector('input');
      if (input) {
        input.id = id;
        if (id === 'luna-wm-input') { input.accept = 'image/png,image/jpeg,image/webp'; input.multiple = true; }
        else { input.accept = ''; }
        input.removeAttribute('onchange');
        if (onPilih) input.addEventListener('change', onPilih);
      }
      musik.parentElement.parentElement.appendChild(label);
    }

    function pasangTombol() {
      tombolLabel('luna-wm-input', 'Add Logo', unggah);
      tombolLabel('luna-wm-text-input', 'Add Teks', null);
      const input = document.getElementById('luna-wm-text-input');
      if (input) {
        input.type = 'text';
        input.classList.remove('hidden');
        input.placeholder = 'Tulis teks...';
        input.style.cssText = 'width:100%;margin-top:5px;background:#191919;color:#fff;border:1px solid rgba(255,255,255,.08);border-radius:8px;padding:6px;font-size:11px';
        input.addEventListener('change', () => {
          tambahTeks(input.value);
          input.value = '';
        });
      }
      daftar();
    }

    function catatan(teks) {
      let e = document.getElementById('luna-wm-note');
      if (!e) {
        e = document.createElement('div');
        e.id = 'luna-wm-note';
        e.style.cssText = 'margin-top:6px;font-size:10px;color:#fca5a5';
        (document.getElementById('fvAudioExtras') || document.body).appendChild(e);
      }
      e.textContent = teks;
      e.style.display = 'block';
      clearTimeout(e._timer);
      e._timer = setTimeout(() => { e.style.display = 'none'; }, 6000);
    }

    function tambahTeks(teks) {
      const t = (teks || '').trim();
      if (!t) return;
      layers.push({ kind: 'text', text: t, font: 'Anton', x: 0.5, y: 0.18, size: 0.07, opacity: 1, color: '#FFFFFF', stroke: 0, strokeColor: '#000000', box: false, uppercase: false });
      gambarUlang(); daftar(); simpan(); pilih(layers.length - 1);
    }

    async function unggah(ev) {
      for (const file of ev.target.files) {
        if (!/^image\/(png|jpeg|webp)$/i.test(file.type)) { catatan('Format harus PNG/JPG/WEBP.'); continue; }
        let r;
        try {
          const res = await fetch(`/api/studio/${encodeURIComponent(pid)}/watermark?filename=${encodeURIComponent(file.name)}`, { method: 'POST', body: file });
          r = await res.json();
          if (!res.ok) { catatan(r.detail || ('Gagal upload (HTTP ' + res.status + ')')); continue; }
        } catch (e) { catatan('Gagal upload: ' + e.message); continue; }
        if (!r.id) { catatan(r.detail || 'Upload tidak mengembalikan gambar.'); continue; }
        layers.push({ id: r.id, url: r.url, name: r.name, x: 0.85, y: 0.1, size: 0.16, opacity: 1 });
      }
      ev.target.value = '';
      gambarUlang(); daftar(); simpan();
      if (layers.length) pilih(layers.length - 1);
      catatan('Logo ditambahkan. Geser di preview.');
    }

    function daftar() {
      let box = document.getElementById('luna-wm-assets');
      if (!box) {
        const induk = document.getElementById('fvAudioExtras');
        if (!induk) return;
        box = document.createElement('div');
        box.id = 'luna-wm-assets';
        box.style.cssText = 'display:flex;flex-direction:column;gap:5px;margin-top:8px';
        induk.appendChild(box);
      }
      box.innerHTML = '';
      layers.forEach((l, i) => {
        const baris = document.createElement('div');
        baris.style.cssText = 'display:flex;align-items:center;gap:7px;background:#191919;border:1px solid rgba(255,255,255,.06);border-radius:10px;padding:5px 7px;cursor:pointer';
        const depan = document.createElement(l.kind === 'text' ? 'span' : 'img');
        if (l.kind === 'text') {
          depan.textContent = 'T';
          depan.style.cssText = 'width:28px;height:28px;display:grid;place-items:center;border-radius:6px;background:#f5b301;color:#111;font-size:12px;font-weight:bold;flex:none';
        } else {
          depan.src = l.url;
          depan.style.cssText = 'width:28px;height:28px;object-fit:cover;border-radius:6px;flex:none';
        }
        const nama = document.createElement('span');
        nama.textContent = l.kind === 'text' ? l.text : (l.name || 'Logo');
        nama.style.cssText = 'flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:11px;color:#d4d4d4';
        const hapus = document.createElement('button');
        hapus.type = 'button'; hapus.textContent = '×';
        hapus.style.cssText = 'background:none;border:0;color:#ef4444;cursor:pointer;font-size:15px';
        hapus.onclick = (e) => { e.stopPropagation(); layers.splice(i, 1); if (aktif === i) aktif = -1; gambarUlang(); daftar(); simpan(); };
        baris.append(depan, nama, hapus);
        baris.onclick = () => pilih(i);
        box.appendChild(baris);
      });
    }

    async function muat() {
      try {
        const r = await api(`/api/studio/${encodeURIComponent(pid)}/watermarks`);
        layers = Array.isArray(r.layers) ? r.layers : [];
        gambarUlang(); daftar();
      } catch (e) { /* abaikan */ }
    }
    let rantaiSimpan = Promise.resolve();
    let antreSimpan = 0;
    function simpan() {
      const body = JSON.stringify({ layers });
      antreSimpan += 1;
      rantaiSimpan = rantaiSimpan
        .then(() => api(`/api/studio/${encodeURIComponent(pid)}/watermarks`, {
          method: 'PUT', headers: { 'Content-Type': 'application/json' }, body
        }))
        .catch(() => {})
        .finally(() => { antreSimpan = Math.max(0, antreSimpan - 1); });
      return rantaiSimpan;
    }

    function bungkus() {
      const kotak = document.getElementById('mediaFrameBox');
      if (!kotak) return null;
      let w = document.getElementById('luna-wm-stage');
      if (!w) {
        w = document.createElement('div');
        w.id = 'luna-wm-stage';
        w.style.cssText = 'position:absolute;pointer-events:none;z-index:10';
        kotak.appendChild(w);
      }
      const bw = kotak.clientWidth, bh = kotak.clientHeight;
      const video = document.getElementById('videoEl');
      const vw = video && video.videoWidth ? video.videoWidth : 0;
      const vh = video && video.videoHeight ? video.videoHeight : 0;
      let cw = bw, ch = bh, ox = 0, oy = 0;
      if (vw && vh) {
        const skala = Math.max(bw / vw, bh / vh);
        cw = vw * skala;
        ch = vh * skala;
        ox = (bw - cw) / 2;
        oy = (bh - ch) / 2;
      }
      Object.assign(w.style, {
        left: ox + 'px', top: oy + 'px', width: cw + 'px', height: ch + 'px'
      });
      return w;
    }

    function gaya(l, el) {
      const stage = document.getElementById('luna-wm-stage');
      const dasar = stage && stage.clientWidth ? stage.clientWidth : 300;
      const batas = l.kind === 'text' ? 6 : 16;
      const lebarPreview = Math.max(batas, dasar * l.size);
      Object.assign(el.style, {
        position: 'absolute', left: (l.x * 100) + '%', top: (l.y * 100) + '%',
        opacity: String(l.opacity), cursor: 'move', pointerEvents: 'auto', userSelect: 'none',
        transform: 'translate(-50%,-50%)'
      });
      if (l.kind === 'text') {
        el.style.whiteSpace = 'pre';
        el.style.fontFamily = l.font || 'Anton';
        el.style.fontSize = lebarPreview + 'px';
        el.style.color = l.color || '#FFFFFF';
        const tebal = Number(l.stroke || 0);
        el.style.webkitTextStroke = tebal > 0 ? `${tebal}px ${l.strokeColor || '#000000'}` : '0';
        el.style.textShadow = 'none';
        el.style.background = l.box ? 'rgba(255,255,255,.9)' : 'transparent';
        el.style.padding = l.box ? '0 8px' : '0';
        el.style.textAlign = 'center';
        if (l.style === 'viral') {
          const pad = Math.max(3, Math.round(lebarPreview * 0.10));
          el.style.border = Math.max(2, Math.round(lebarPreview * 0.035)) + 'px solid #FFD400';
          el.style.background = 'rgba(10,10,10,.82)';
          el.style.borderRadius = Math.max(6, Math.round(lebarPreview * 0.12)) + 'px';
          el.style.padding = pad + 'px ' + (pad * 2) + 'px';
          el.style.lineHeight = '1.06';
          el.style.textAlign = 'center';
        }
      } else {
        el.style.width = lebarPreview + 'px';
        el.style.height = 'auto';
        el.style.objectFit = 'contain';
      }
    }


    function pandu(w) {
      let g = document.getElementById('luna-wm-guides');
      if (!g) {
        g = document.createElement('div');
        g.id = 'luna-wm-guides';
        g.style.cssText = 'position:absolute;inset:0;pointer-events:none;z-index:25;display:none';
        g.innerHTML = '<div data-v style="position:absolute;top:0;bottom:0;width:1px;background:#f5b301;left:50%;display:none"></div>'
          + '<div data-h style="position:absolute;left:0;right:0;height:1px;background:#f5b301;top:50%;display:none"></div>';
        w.appendChild(g);
      }
      return g;
    }

    function isiTeks(l, el) {
      const mentah = String(l.text || "");
      const teks = l.uppercase ? mentah.toUpperCase() : mentah;
      if (l.style !== "viral") { el.textContent = teks; return; }
      const aman = (x) => x.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      el.innerHTML = teks.split("\n").map((baris, i) => {
        const warna = i === 1 ? (l.line2Color || "#FFD400") : (l.color || "#FFFFFF");
        return '<span style="color:' + warna + '">' + aman(baris) + "</span>";
      }).join("<br>");
    }

    function sinkronWaktu() {
      const video = document.getElementById('videoEl');
      const t = video ? Number(video.currentTime || 0) : 0;
      const stage = document.getElementById('luna-wm-stage');
      if (!stage) return;
      stage.querySelectorAll('[data-luna-idx]').forEach((el) => {
        const l = layers[Number(el.dataset.lunaIdx)];
        if (!l) return;
        const mulai = l.start === undefined || l.start === '' || t >= Number(l.start);
        const akhir = l.end === undefined || l.end === '' || t <= Number(l.end);
        el.style.display = (mulai && akhir) ? '' : 'none';
      });
    }

    function gambarUlang() {
      const w = bungkus();
      if (!w) return;
      w.innerHTML = '';
      layers.forEach((l, i) => {
        const el = document.createElement(l.kind === 'text' ? 'div' : 'img');
        if (l.kind !== 'text') { el.src = l.url; el.draggable = false; }
        else isiTeks(l, el);
        el.dataset.lunaLayer = '1';
        el.style.touchAction = 'none';
        gaya(l, el);
        const sedangEdit = panel.style.display !== 'none' && i === aktif;
        if (sedangEdit) el.style.outline = '1px dashed rgba(255,255,255,.85)';
        el.addEventListener('pointerdown', (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          if (aktif !== i) {
            aktif = i;
            w.querySelectorAll('[data-luna-layer]').forEach(x => { x.style.outline = 'none'; });
            el.style.outline = '1px dashed rgba(255,255,255,.85)';
            isiPanel(i);
          }
          const box = w.getBoundingClientRect();
          const sx = ev.clientX, sy = ev.clientY, lx = l.x, ly = l.y;
          const g = pandu(w);
          const gv = g.querySelector('[data-v]'), gh = g.querySelector('[data-h]');
          g.style.display = 'block';
          const pindah = (e) => {
            let nx = Math.max(0, Math.min(1, lx + (e.clientX - sx) / box.width));
            let ny = Math.max(0, Math.min(1, ly + (e.clientY - sy) / box.height));
            const snap = 0.02;
            const snapV = Math.abs(nx - 0.5) < snap;
            const snapH = Math.abs(ny - 0.5) < snap;
            if (snapV) nx = 0.5;
            if (snapH) ny = 0.5;
            gv.style.display = snapV ? 'block' : 'none';
            gh.style.display = snapH ? 'block' : 'none';
            l.x = nx; l.y = ny;
            gaya(l, el);
          };
          const lepas = () => {
            window.removeEventListener('pointermove', pindah);
            window.removeEventListener('pointerup', lepas);
            g.style.display = 'none';
            simpan(); gambarUlang();
          };
          window.addEventListener('pointermove', pindah);
          window.addEventListener('pointerup', lepas);
        });
        el.dataset.lunaIdx = String(i);
        w.appendChild(el);
        if (sedangEdit) {
          const gagang = document.createElement('div');
          gagang.setAttribute('data-gagang', '1');
          Object.assign(gagang.style, {
            position: 'absolute', width: '16px', height: '16px', background: '#fff',
            border: '2px solid #e5e5e5', borderRadius: '50%', cursor: 'nwse-resize',
            pointerEvents: 'auto', zIndex: '30', touchAction: 'none'
          });
          const r0 = el.getBoundingClientRect(), wr0 = w.getBoundingClientRect();
          gagang.style.left = (r0.right - wr0.left - 8) + 'px';
          gagang.style.top = (r0.bottom - wr0.top - 8) + 'px';
          gagang.addEventListener('pointerdown', (ev) => {
            ev.preventDefault(); ev.stopPropagation();
            const wr = w.getBoundingClientRect();
            const awal = el.getBoundingClientRect();
            const sx = ev.clientX;
            const size0 = l.size;
            const w0 = awal.width, h0 = awal.height;
            const cx0 = (awal.left + awal.width / 2 - wr.left) / wr.width;
            const cy0 = (awal.top + awal.height / 2 - wr.top) / wr.height;
            const minPx = l.kind === 'text' ? 8 : 24;
            const ubah = (e) => {
              const lebarBaru = Math.max(minPx, w0 + (e.clientX - sx));
              const skala = lebarBaru / w0;
              l.size = Math.max(0.005, Math.min(1.0, size0 * skala));
              const rasio = l.size / size0;
              l.x = Math.max(0, Math.min(1, cx0 + ((w0 * rasio - w0) / 2) / wr.width));
              l.y = Math.max(0, Math.min(1, cy0 + ((h0 * rasio - h0) / 2) / wr.height));
              gaya(l, el);
              const r = el.getBoundingClientRect();
              gagang.style.left = (r.right - wr.left - 8) + 'px';
              gagang.style.top = (r.bottom - wr.top - 8) + 'px';
            };
            const lepas = () => { window.removeEventListener('pointermove', ubah); window.removeEventListener('pointerup', lepas); simpan(); };
            window.addEventListener('pointermove', ubah);
            window.addEventListener('pointerup', lepas);
          });
          w.appendChild(gagang);
        }
      });
      sinkronWaktu();
    }

    // panel kontrol inline di panel kiri
    const panel = document.createElement('div');
    panel.id = 'luna-wm-panel';
    panel.style.cssText = 'position:fixed;right:14px;top:76px;z-index:999999;width:300px;max-height:82vh;overflow-y:auto;padding:10px;border-radius:10px;background:#141414;border:1px solid rgba(255,255,255,.08);font-size:12px;display:none';
    panel.innerHTML = `
      <div style="position:sticky;top:0;z-index:6;background:#141414;display:flex;justify-content:space-between;align-items:center;padding-bottom:6px">
        <button type="button" id="luna-wm-toggle" style="background:none;border:0;color:#e5e5e5;font-size:12px;font-weight:600;cursor:pointer;padding:0">Atur Overlay <span id="luna-wm-arrow">v</span></button>
        <button type="button" id="luna-wm-done" style="background:#232323;color:#d4d4d4;border:1px solid rgba(255,255,255,.08);border-radius:6px;padding:2px 7px;font-size:10px;cursor:pointer">Tutup</button>
      </div>
      <div style="display:flex;gap:4px;margin:8px 0">
        <input id="luna-wm-newtext" placeholder="Tulis teks, Enter untuk tambah" style="flex:1;min-width:0;background:#191919;color:#e5e5e5;border:1px solid rgba(255,255,255,.08);border-radius:7px;padding:6px;font-size:11px">
        <button type="button" id="luna-wm-newtext-go" style="background:#e5e5e5;color:#111;border:0;border-radius:7px;padding:5px 9px;font-size:11px;cursor:pointer">Tambah</button>
      </div>
      <input type="file" id="luna-wm-input" accept="image/png,image/jpeg,image/webp" multiple style="display:none">
      <div id="luna-wm-body" style="display:none;margin-top:8px;max-height:30vh;overflow-y:auto;overscroll-behavior:contain">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:8px">
          <button type="button" id="luna-wm-add-logo" style="background:#1f1f1f;color:#e5e5e5;border:1px solid rgba(255,255,255,.08);border-radius:7px;padding:6px;font-size:10px;cursor:pointer">+ Logo</button>
          <button type="button" id="luna-wm-add-text" style="background:#1f1f1f;color:#e5e5e5;border:1px solid rgba(255,255,255,.08);border-radius:7px;padding:6px;font-size:10px;cursor:pointer">+ Teks</button>
        </div>
        <div style="font-size:9px;text-transform:uppercase;letter-spacing:.06em;color:#6b7280;margin-bottom:4px">Template overlay</div>
        <div style="display:flex;gap:4px;margin-bottom:4px">
          <input id="luna-tpl-name" placeholder="Nama template" style="flex:1;min-width:0;background:#191919;color:#e5e5e5;border:1px solid rgba(255,255,255,.08);border-radius:6px;padding:4px 6px;font-size:10px">
          <button type="button" id="luna-tpl-save" style="background:#232323;color:#d4d4d4;border:1px solid rgba(255,255,255,.08);border-radius:6px;padding:4px 7px;font-size:10px;cursor:pointer">Simpan</button>
        </div>
        <div style="display:grid;grid-template-columns:1fr auto auto;gap:4px;margin-bottom:8px">
          <select id="luna-tpl-list" style="min-width:0;background:#191919;color:#e5e5e5;border:1px solid rgba(255,255,255,.08);border-radius:6px;padding:4px;font-size:10px"></select>
          <button type="button" id="luna-tpl-apply" style="background:#e5e5e5;color:#111;border:0;border-radius:6px;padding:4px 7px;font-size:10px;cursor:pointer">Pakai</button>
          <button type="button" id="luna-tpl-del" style="background:#232323;color:#f87171;border:1px solid rgba(255,255,255,.08);border-radius:6px;padding:4px 6px;font-size:10px;cursor:pointer">Hapus</button>
        </div>
        <div id="luna-wm-fields" style="margin-bottom:6px"></div>
        <div style="color:#9ca3af;font-size:10px">Opasitas <span id="luna-wm-opv"></span></div><input type="range" id="luna-wm-op" min="5" max="100" style="width:100%">
        <div style="color:#9ca3af;font-size:10px">Ukuran <span id="luna-wm-szv"></span></div><input type="range" id="luna-wm-sz" min="1" max="100" style="width:100%">
        <div style="display:flex;gap:4px;margin-top:6px">
          <input id="luna-wm-start" type="number" step="0.1" min="0" placeholder="Mulai dtk" style="flex:1;min-width:0;background:#191919;color:#e5e5e5;border:1px solid rgba(255,255,255,.08);border-radius:7px;padding:5px;font-size:10px">
          <input id="luna-wm-end" type="number" step="0.1" min="0" placeholder="Akhir dtk" style="flex:1;min-width:0;background:#191919;color:#e5e5e5;border:1px solid rgba(255,255,255,.08);border-radius:7px;padding:5px;font-size:10px">
        </div>
        <button type="button" id="luna-wm-clear" style="width:100%;margin-top:5px;background:#2a1515;color:#fca5a5;border:1px solid rgba(255,255,255,.08);border-radius:7px;padding:5px;font-size:10px;cursor:pointer">Hapus semua overlay</button>
        <button type="button" id="luna-wm-center" style="width:100%;margin-top:6px;background:#232323;color:#d4d4d4;border:1px solid rgba(255,255,255,.08);border-radius:7px;padding:5px;font-size:10px;cursor:pointer">Tengah (snap)</button>
        <div style="margin-top:6px;color:#6b7280;font-size:9px">Geser di preview; garis kuning = tengah.</div>
      </div>
    `;

    function isiPanel(i) {
      const l = layers[i];
      if (!l) return;
      const fields = panel.querySelector('#luna-wm-fields');
      if (l.kind === 'text') {
        fields.innerHTML = `
          <textarea id="luna-wm-text" rows="2" style="width:100%;background:#191919;color:#fff;border:1px solid rgba(255,255,255,.08);border-radius:8px;padding:7px;font-size:11px">${(l.text || '').replace(/</g, '&lt;')}</textarea>
          <button type="button" id="luna-wm-viral" style="width:100%;margin-top:6px;background:#232323;color:#fde047;border:1px solid rgba(255,255,255,.08);border-radius:7px;padding:5px;font-size:10px;cursor:pointer">Style Viral Kuning</button>
          <div style="display:flex;gap:6px;margin-top:6px">
            <select id="luna-wm-font" style="flex:1;background:#191919;color:#fff;border:1px solid rgba(255,255,255,.08);border-radius:8px;padding:5px;font-size:11px">
              <option>Anton</option><option>Bebas Neue</option><option>Poppins</option><option>Poppins ExtraBold</option><option>Montserrat</option>
            </select>
            <input type="color" id="luna-wm-color" value="${l.color || '#ffffff'}" style="width:38px;border:0;background:none">
            <input type="color" id="luna-wm-strokecolor" value="${l.strokeColor || '#000000'}" style="width:38px;border:0;background:none">
          </div>
          <label style="display:block;margin-top:5px"><input type="checkbox" id="luna-wm-box"> Box putih</label>

          <label style="display:block"><input type="checkbox" id="luna-wm-upper"> Huruf besar semua</label>
          <label style="display:block;margin-top:4px">Outline <span id="luna-wm-strokev"></span></label>
          <input type="range" id="luna-wm-stroke" min="0" max="8" value="${l.stroke || 0}" style="width:100%">`;
        fields.querySelector('#luna-wm-font').value = l.font || 'Anton';
        fields.querySelector('#luna-wm-box').checked = !!l.box;
        fields.querySelector('#luna-wm-upper').checked = !!l.uppercase;
        fields.querySelector('#luna-wm-strokev').textContent = String(l.stroke || 0);
        fields.querySelector('#luna-wm-text').oninput = (e) => { l.text = e.target.value; layers[i] = l; gambarUlang(); daftar(); simpan(); };
        fields.querySelector('#luna-wm-font').onchange = (e) => { l.font = e.target.value; gambarUlang(); simpan(); };
        fields.querySelector('#luna-wm-color').oninput = (e) => { l.color = e.target.value; gambarUlang(); simpan(); };
        fields.querySelector('#luna-wm-strokecolor').oninput = (e) => { l.strokeColor = e.target.value; gambarUlang(); simpan(); };
        fields.querySelector('#luna-wm-box').onchange = (e) => { l.box = e.target.checked; gambarUlang(); simpan(); };
        fields.querySelector('#luna-wm-viral').onclick = () => {
          Object.assign(l, { style: 'viral', font: 'Anton', uppercase: true,
            size: 0.09, color: '#FFFFFF', line2Color: '#FFD400', box: false });
          gambarUlang(); daftar(); simpan(); isiPanel(i);
        };
        fields.querySelector('#luna-wm-upper').onchange = (e) => { l.uppercase = e.target.checked; gambarUlang(); simpan(); };
        fields.querySelector('#luna-wm-stroke').oninput = (e) => {
          l.stroke = Number(e.target.value);
          fields.querySelector('#luna-wm-strokev').textContent = e.target.value;
          gambarUlang(); simpan();
        };
      } else {
        fields.innerHTML = `<div style="display:flex;gap:9px;align-items:center"><img src="${l.url}" style="width:46px;height:46px;object-fit:cover;border-radius:8px"><span style="font-size:11px;color:#9ca3af">${(l.name || 'Logo').replace(/</g, '&lt;')}</span></div>`;
      }
      panel.querySelector('#luna-wm-op').value = Math.round(l.opacity * 100);
      panel.querySelector('#luna-wm-sz').value = Math.round(l.size * 100);
      panel.querySelector('#luna-wm-opv').textContent = Math.round(l.opacity * 100) + '%';
      panel.querySelector('#luna-wm-szv').textContent = Math.round(l.size * 100) + '%';
      panel.querySelector('#luna-wm-start').value = l.start === undefined || l.start === '' ? '' : l.start;
      panel.querySelector('#luna-wm-end').value = l.end === undefined || l.end === '' ? '' : l.end;
    }
    function pilih(i) { aktif = i; isiPanel(i); panel.style.display = 'block'; const b = panel.querySelector('#luna-wm-body'); if (b) b.style.display = 'block'; gambarUlang(); }

    function mulai() {
      document.body.appendChild(panel);
      muat();
      const body = panel.querySelector('#luna-wm-body');
      const panah = panel.querySelector('#luna-wm-arrow');
      const setBuka = (buka) => {
        body.style.display = buka ? 'block' : 'none';
        panah.textContent = buka ? '^' : 'v';
      };
      panel.querySelector('#luna-wm-toggle').onclick = () => setBuka(body.style.display === 'none');
      const tutup = () => { aktif = -1; setBuka(false); gambarUlang(); };
      window.__lunaSimpanOverlay = () => simpan();
      const finput = panel.querySelector('#luna-wm-input');
      if (finput) finput.addEventListener('change', unggah);

      // jadikan tab Overlay di panel kanan
      const tabs = document.getElementById('aiRightTabs');
      const cap = document.getElementById('panelCaption');
      const pane = document.createElement('div');
      pane.id = 'panelOverlay';
      pane.className = 'hidden flex-1 min-h-0 flex flex-col gap-3 overflow-y-auto panel-scroll pr-1 pb-1';
      (cap?.parentElement || document.body).appendChild(pane);
      panel.style.cssText = 'position:static;width:100%;max-height:none;overflow:visible;padding:0;border:0;background:transparent;box-shadow:none;font-size:12px;display:block';
      pane.appendChild(panel);
      window.__lunaOverlayTab = () => {
        document.querySelectorAll('.right-tab').forEach((b) => b.classList.toggle('is-active', b.dataset.tab === 'overlay'));
        ['panelSubtitle', 'panelCaption'].forEach((id) => document.getElementById(id)?.classList.add('hidden'));
        pane.classList.remove('hidden');
        setBuka(true);
      };
      if (tabs) {
        const tabBtn = document.createElement('button');
        tabBtn.type = 'button';
        tabBtn.className = 'flat-chip right-tab';
        tabBtn.dataset.tab = 'overlay';
        tabBtn.innerHTML = '<span>Overlay</span>';
        tabBtn.onclick = window.__lunaOverlayTab;
        tabs.appendChild(tabBtn);
      }
      const asliSwitch = window.switchRightTab;
      if (typeof asliSwitch === 'function') {
        window.switchRightTab = function (tab) {
          if (tab === 'overlay') { window.__lunaOverlayTab(); return; }
          asliSwitch(tab);
          pane.classList.add('hidden');
        };
      }
      panel.querySelector('#luna-wm-done').onclick = tutup;
      // pastikan posisi overlay tersimpan sebelum ekspor/download
      document.addEventListener('click', (ev) => {
        const tombol = ev.target.closest('#btnExportWorkspace, #btnDownloadClip');
        if (!tombol || antreSimpan === 0) return;
        ev.preventDefault();
        ev.stopImmediatePropagation();
        rantaiSimpan.then(() => setTimeout(() => tombol.click(), 0));
      }, true);

      document.addEventListener('pointerdown', (ev) => {
        if (panel.style.display === 'none') return;
        if (ev.target.closest('#luna-wm-panel') || ev.target.closest('[data-luna-layer]') || ev.target.closest('[data-gagang]')) return;
        aktif = -1; gambarUlang();
      }, true);
      panel.querySelector('#luna-wm-add-logo').onclick = () => document.getElementById('luna-wm-input')?.click();
      panel.querySelector('#luna-wm-add-text').onclick = () => panel.querySelector('#luna-wm-newtext').focus();
      const tambahDariInput = () => {
        const inputBaru = panel.querySelector('#luna-wm-newtext');
        tambahTeks(inputBaru.value);
        inputBaru.value = '';
      };
      panel.querySelector('#luna-wm-newtext').addEventListener('keydown', (e) => {
        if (e.key === 'Enter') { e.preventDefault(); tambahDariInput(); }
      });
      panel.querySelector('#luna-wm-newtext-go').onclick = tambahDariInput;
      panel.querySelector('#luna-wm-center').onclick = () => {
        const idx = indek();
        if (idx < 0) return catatan('Pilih logo/teks dulu.');
        layers[idx].x = 0.5; layers[idx].y = 0.5;
        gambarUlang(); simpan();
      };
      async function muatTemplate() {
        try {
          const r = await api('/api/templates');
          const sel = panel.querySelector('#luna-tpl-list');
          sel.innerHTML = '<option value="">Pilih template tersimpan...</option>';
          (r.templates || []).forEach((t) => {
            const o = document.createElement('option');
            o.value = t.name; o.textContent = t.name + ' (' + t.count + ')';
            sel.appendChild(o);
          });
        } catch (e) { /* abaikan */ }
      }
      panel.querySelector('#luna-tpl-save').onclick = async () => {
        const nama = panel.querySelector('#luna-tpl-name').value.trim();
        if (!nama) return catatan('Isi nama template dulu.');
        const r = await api('/api/templates', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: nama, project_id: pid }) }).catch(() => ({}));
        catatan(r.ok ? ('Template "' + nama + '" disimpan.') : (r.detail || 'Gagal menyimpan template'));
        panel.querySelector('#luna-tpl-name').value = '';
        await muatTemplate();
        panel.querySelector('#luna-tpl-list').value = nama;
      };
      panel.querySelector('#luna-tpl-apply').onclick = async () => {
        const nama = panel.querySelector('#luna-tpl-list').value;
        if (!nama) return catatan('Belum ada template.');
        const r = await api('/api/templates/apply', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: nama, project_id: pid }) }).catch(() => ({}));
        if (r.ok) { layers = r.layers || []; gambarUlang(); daftar(); catatan('Template "' + nama + '" diterapkan.'); }
        else catatan(r.detail || 'Gagal menerapkan template');
      };
      panel.querySelector('#luna-tpl-del').onclick = async () => {
        const nama = panel.querySelector('#luna-tpl-list').value;
        if (!nama) return;
        await fetch('/api/templates/' + encodeURIComponent(nama), { method: 'DELETE' }).catch(() => {});
        muatTemplate();
      };
      muatTemplate();
      panel.querySelector('#luna-wm-op').oninput = (e) => {
        const idx = indek();
        if (idx < 0) return;
        layers[idx].opacity = Number(e.target.value) / 100;
        panel.querySelector('#luna-wm-opv').textContent = e.target.value + '%';
        gambarUlang(); simpan();
      };
      panel.querySelector('#luna-wm-sz').oninput = (e) => {
        const idx = indek();
        if (idx < 0) return;
        layers[idx].size = Math.max(0.005, Number(e.target.value) / 100);
        panel.querySelector('#luna-wm-szv').textContent = e.target.value + '%';
        gambarUlang(); simpan();
      };
      ['#luna-wm-start', '#luna-wm-end'].forEach((sel) => {
        panel.querySelector(sel).oninput = (e) => {
          const idx = indek();
          if (idx < 0) return;
          const kunci = sel === '#luna-wm-start' ? 'start' : 'end';
          const nilai = e.target.value.trim();
          if (nilai === '') delete layers[idx][kunci];
          else layers[idx][kunci] = Number(nilai);
          gambarUlang(); simpan();
        };
      });
      panel.querySelector('#luna-wm-clear').onclick = () => {
        layers = []; aktif = -1; gambarUlang(); daftar(); simpan();
      };
      setInterval(sinkronWaktu, 200);
      window.addEventListener('resize', () => gambarUlang());
      const kotakVideo = document.getElementById('mediaFrameBox');
      if (kotakVideo && window.ResizeObserver) new ResizeObserver(() => gambarUlang()).observe(kotakVideo);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mulai);
    else mulai();
  })();




  // Batch export/download Studio (fork arieprh)
  (() => {
    if (!location.pathname.match(/\/studio\//)) return;
    const btn = document.createElement('button');
    btn.id = 'luna-batch-btn'; btn.type = 'button'; btn.textContent = 'Batch';
    btn.className = 'export-pill-btn'; btn.title = 'Export / download beberapa klip';
    const panel = document.createElement('div');
    panel.id = 'luna-batch-panel';
    panel.style.cssText = 'position:fixed;right:14px;top:76px;z-index:999999;width:300px;max-height:80vh;overflow-y:auto;padding:12px;border-radius:12px;background:#111a2b;color:#e5e7eb;border:1px solid rgba(255,255,255,.18);box-shadow:0 18px 50px rgba(0,0,0,.5);font-size:12px;display:none';
    panel.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
        <b>Batch Klip</b><button type="button" id="luna-batch-close" style="background:none;border:0;color:#9ca3af;cursor:pointer">Tutup</button>
      </div>
      <button type="button" id="luna-batch-all" style="width:100%;margin-bottom:6px;background:#232323;color:#d4d4d4;border:1px solid rgba(255,255,255,.08);border-radius:7px;padding:5px;font-size:11px;cursor:pointer">Pilih semua / batal</button>
      <div id="luna-batch-list" style="display:flex;flex-direction:column;gap:4px;max-height:40vh;overflow-y:auto"></div>
      <div style="display:flex;gap:6px;margin-top:8px">
        <button type="button" id="luna-batch-download" style="flex:1;background:#232323;color:#d4d4d4;border:1px solid rgba(255,255,255,.08);border-radius:7px;padding:6px;font-size:11px;cursor:pointer">Download</button>
        <button type="button" id="luna-batch-export" style="flex:1;background:#e5e5e5;color:#111;border:0;border-radius:7px;padding:6px;font-size:11px;cursor:pointer">Export</button>
      </div>
      <div id="luna-batch-status" style="margin-top:6px;color:#9ca3af;font-size:11px"></div>
    `;

    function daftar() {
      const box = panel.querySelector('#luna-batch-list');
      box.innerHTML = '';
      const clips = (typeof WORKSPACE_CLIPS !== 'undefined' && Array.isArray(WORKSPACE_CLIPS)) ? WORKSPACE_CLIPS : [];
      clips.forEach((c, i) => {
        const label = document.createElement('label');
        label.style.cssText = 'display:flex;align-items:center;gap:7px;background:#191919;border:1px solid rgba(255,255,255,.06);border-radius:7px;padding:5px 7px;font-size:11px';
        const cb = document.createElement('input');
        cb.type = 'checkbox'; cb.value = c.id;
        const sp = document.createElement('span');
        sp.textContent = (i + 1) + '. ' + (c.title || c.id);
        sp.style.cssText = 'flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap';
        label.append(cb, sp);
        box.appendChild(label);
      });
    }

    async function proses(mode) {
      const status = (t) => { panel.querySelector('#luna-batch-status').textContent = t; };
      if (typeof state === 'undefined' || state.exporting) return status('Sedang render, tunggu dulu.');
      const ids = Array.from(panel.querySelectorAll('#luna-batch-list input:checked')).map((x) => x.value);
      if (!ids.length) return status('Pilih minimal satu klip.');
      const asal = state.activeIdx;
      for (let n = 0; n < ids.length; n++) {
        const id = ids[n];
        const index = WORKSPACE_CLIPS.findIndex((c) => c.id === id);
        if (index < 0) continue;
        status((mode === 'workspace' ? 'Export' : 'Download') + ' ' + (n + 1) + '/' + ids.length + '...');
        selectWorkspaceClip(index);
        await new Promise((r) => setTimeout(r, 550));
        if (typeof persistDraftToServer === 'function') await persistDraftToServer(false).catch(() => {});
        if (window.__lunaSimpanOverlay) await window.__lunaSimpanOverlay().catch(() => {});
        await runStudioRenderJob(mode);
        await new Promise((r) => setTimeout(r, 900));
      }
      selectWorkspaceClip(asal);
      status('Selesai ' + ids.length + ' klip.');
    }

    function mulai() {
      const induk = document.getElementById('btnExportWorkspace')?.parentElement;
      if (induk) induk.insertBefore(btn, document.getElementById('btnExportWorkspace'));
      else document.body.appendChild(btn);
      document.body.appendChild(panel);
      btn.onclick = () => {
        panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
        if (panel.style.display === 'block') daftar();
      };
      panel.querySelector('#luna-batch-close').onclick = () => { panel.style.display = 'none'; };
      panel.querySelector('#luna-batch-all').onclick = () => {
        const cbs = Array.from(panel.querySelectorAll('#luna-batch-list input'));
        const all = cbs.every((x) => x.checked);
        cbs.forEach((x) => { x.checked = !all; });
      };
      panel.querySelector('#luna-batch-download').onclick = () => proses('download');
      panel.querySelector('#luna-batch-export').onclick = () => proses('workspace');
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mulai);
    else mulai();
  })();

})();
