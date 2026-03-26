# Database Structure - LMS MySQL Schema

## ER Diagram (Mermaid)
```mermaid
erDiagram
    NGUOI_DUNG ||--o{ NGUOI_DUNG_VAI_TRO : has
    VAI_TRO ||--o{ VAI_TRO_QUYEN : has
    NGUOI_DUNG ||--o{ KHOA_HOC : teaches
    KHOA_HOC ||--o{ CHUONG_HOC : contains
    CHUONG_HOC ||--o{ BAI_HOC : contains
    BAI_HOC ||--o{ TAI_LIEU : has
    NGUOI_DUNG ||--o{ DANG_KY_KHOA_HOC : enrolls
    DANG_KY_KHOA_HOC }|--|| KHOA_HOC : for
    NGUOI_DUNG }|--|| TIEN_DO_BAI_HOC : tracks
    BAI_HOC ||--o{ TIEN_DO_BAI_HOC : in
    KHOA_HOC ||--o{ BAI_TAP : has
    NGUOI_DUNG ||--o{ NOP_BAI : submits
    BAI_TAP ||--o{ NOP_BAI : receives
    KHOA_HOC ||--o{ BAI_KIEM_TRA : has
    BAI_KIEM_TRA ||--o{ CAU_HOI : contains
    CAU_HOI ||--o{ LUA_CHON : options
    NGUOI_DUNG ||--o{ LAN_LAM_BAI : attempts
    BAI_KIEM_TRA ||--o{ LAN_LAM_BAI : for
    LAN_LAM_BAI ||--o{ CAU_TRA_LOI : answers
    NGUOI_DUNG ||--o{ DON_HANG : orders
    DON_HANG ||--o{ THANH_TOAN : pays
    DON_HANG ||--o{ CHI_TIET_DON_HANG : items
    KHOA_HOC ||--o{ CHI_TIET_DON_HANG : sold
```

## Key Tables Summary

### 1. **Core Entities**
| Table | Purpose | Key Fields |
|-------|---------|------------|
| `nguoi_dung` | Users (GV/HV/Admin) | id, email, ten_dang_nhap, bi_khoa |
| `vai_tro` | Roles | id, ten ('admin', 'giang_vien', 'hoc_vien') |
| `khoa_hoc` | Courses | id, tieu_de, giang_vien_id, gia, trang_thai |

### 2. **Learning Path**
- `chuong_hoc` → `bai_hoc` (video_url, tong_quan)
- `tien_do_bai_hoc`: Track phan_tram_xem per user-lesson

### 3. **Assessment**
- `bai_tap` → `nop_bai` (file upload + manual grade)
- `bai_kiem_tra` → `cau_hoi` → `lua_chon` (auto-grade)
- `lan_lam_bai`: Multi-attempts + anti-cheat (so_lan_vi_pham)

### 4. **Business**
`don_hang` → `chi_tiet_don_hang` → `thanh_toan` (auto-confirm 5s, no proof image)
- `chung_chi`: Auto-generate on completion

### 5. **Social/Utility**
- `binh_luan`: Nested comments on lessons
- `thong_bao`: Push per user
- `forum_*`: Discussion boards
- `audit_log`: Security tracking

## Indexes & Performance
```sql
-- Critical indexes (already in schema)
INDEX(giang_vien_id), INDEX(nguoi_dung_id)
UNIQUE(nguoi_dung_id, khoa_hoc_id) -- Prevent double enroll
PRIMARY KEY(nguoi_dung_id, bai_hoc_id) -- Progress
```

## Relationships Rules
- **1:N**: User teaches many courses, Course has many chapters
- **M:N**: User enrolls many courses (dang_ky_khoa_hoc)
- **Cascade**: DELETE course → chapters/lessons/assignments cascade
- **Soft Delete**: Use `deleted_at` future cho audit

**Total Tables: 28**. Schema production-ready với transactions cho payment/enroll.
