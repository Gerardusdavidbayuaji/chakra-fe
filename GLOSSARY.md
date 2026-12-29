# Installment Payment

Konteks untuk rencana cicilan (premi), jadwal cicilan per bulan, pembayaran, dan pengingat. Istilah utama memakai nama di kode (Bahasa Inggris), dengan istilah bisnis Bahasa Indonesia sebagai alias.

## Language

**Premium** (premi):
Rencana cicilan milik satu pengguna. Berisi total yang harus dibayar, jumlah cicilan per bulan, durasi (tenor), tanggal jatuh tempo per bulan, dan masa tenggang.
_Avoid_: Plan, policy

**Premium cancelled** (premi dibatalkan):
Status sebuah Premium yang berarti seluruh rencana cicilan dihentikan.
_Avoid_: Terminated, closed

**Installment** (cicilan):
Satu jadwal pembayaran di dalam sebuah Premium, dengan nomor urut, tanggal jatuh tempo, dan jumlah. Cicilan dibayar berurutan: cicilan ke-n hanya bisa dibayar jika semua cicilan sebelumnya sudah lunas.
_Avoid_: Payment, bill

**Installment cancelled** (cicilan dibatalkan):
Status sebuah Installment yang belum lunas saat Premium dibatalkan. Cicilan yang sudah Paid tidak berubah. Ini berbeda dari Premium cancelled, dan tidak pernah berdiri sendiri.
_Avoid_: Skipped, voided

**Grace period** (masa tenggang):
Jumlah hari setelah jatuh tempo sebuah Installment, selama Installment itu belum dianggap terlambat.
_Avoid_: Tolerance, late window

**Payment transaction** (transaksi pembayaran):
Satu percobaan pembayaran untuk sebuah Installment melalui gateway pembayaran, dengan status dan hasilnya.
_Avoid_: Payment attempt, charge

**Pending payment** (pembayaran menunggu):
Payment transaction yang sudah dibuat dan sedang menunggu pembayaran di gateway. Belum ada dana yang diterima.
_Avoid_: Processing, in progress

**Paid installment** (cicilan lunas):
Status Installment setelah pembayaran tercatat settled di gateway dan dicocokkan ke cicilan itu. Waktu pelunasan tercatat.
_Avoid_: Settled, completed

**Failed payment** (pembayaran gagal):
Payment transaction yang ditolak oleh gateway setelah pembayaran dicoba.
_Avoid_: Declined, rejected

**Expired payment** (pembayaran kedaluwarsa):
Payment transaction yang sesi atau link pembayarannya kedaluwarsa sebelum ada pembayaran.
_Avoid_: Timed out, abandoned

**Unapplied payment** (pembayaran belum teralokasi):
Payment transaction yang belum dicocokkan dengan Installment mana pun. Admin yang menanganinya.
_Avoid_: Orphan payment, suspense

**Allocated payment** (pembayaran teralokasi):
Payment transaction yang sudah dicocokkan ke satu Installment melalui Allocation.
_Avoid_: Matched payment, applied payment

**Allocation** (alokasi):
Tindakan mencocokkan Unapplied payment ke sebuah Installment.
_Avoid_: Assignment, matching

**Refund** (pengembalian dana):
Pengembalian uang untuk Unapplied payment kepada pengguna, dicatat dengan nomor referensi refund. Cicilan tidak berubah karena pembayaran itu belum teralokasi. Pembayaran yang sudah Allocated tidak bisa direfund dari halaman ini.
_Avoid_: Reversal, chargeback

**Pending installment** (cicilan menunggu):
Status Installment yang belum lunas dan belum masuk tahap pengingat maupun Overdue. Urutannya: Pending, lalu Reminder stage, lalu Overdue jika masih belum lunas setelah masa tenggang.
_Avoid_: Upcoming, scheduled

**Reminder** (pengingat):
Pesan yang dikirim kepada pengguna tentang Installment yang akan jatuh tempo atau sudah lewat jatuh tempo. Bisa dijeda per Premium. Jumlah pengingat yang sudah terkirim dicatat untuk setiap Installment.
_Avoid_: Notification, alert

**Reminder stage** (tahap pengingat):
Tahap pengingat yang sedang berlaku untuk sebuah Installment, yaitu `Reminder1` (pengingat pertama) atau `Reminder2` (pengingat kedua). Ini adalah status cicilan, bukan jumlah pengingat yang sudah terkirim.
_Avoid_: Reminder count, reminder level

**Overdue** (terlambat):
Status Installment yang belum lunas setelah masa tenggang berakhir. Istilah `terlambat` di tampilan merujuk ke konsep yang sama.
_Avoid_: Late, past due

**Premium overdue** (premi overdue):
Premium yang sedang memiliki Installment berstatus Overdue.
_Avoid_: Late premium, delinquent

**Completed premium** (premi lunas):
Premium yang semua Installment-nya sudah lunas.
_Avoid_: Finished, paid off

**User** (pengguna):
Orang yang memiliki akun di sistem. Perannya `User` atau `Admin`. Pelanggan yang memegang Premium adalah User dengan peran `User`.
_Avoid_: Account, Customer, Client
