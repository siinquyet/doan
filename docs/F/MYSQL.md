CREATE DATABASE IF NOT EXISTS lms;
USE lms;

-- ========================
-- NGUOI DUNG
-- ========================
CREATE TABLE nguoi_dung (
  id INT AUTO_INCREMENT PRIMARY KEY,
  ten_dang_nhap VARCHAR(100) UNIQUE NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  mat_khau VARCHAR(255) NOT NULL,
  ten VARCHAR(100) NOT NULL,
  ho VARCHAR(100) NOT NULL,
  anh_dai_dien VARCHAR(255),
  so_dien_thoai VARCHAR(20),
  dia_chi TEXT,
  gioi_thieu TEXT,
  bi_khoa TINYINT(1) DEFAULT 0,
  ngay_tham_gia DATETIME DEFAULT CURRENT_TIMESTAMP,
  facebook_url VARCHAR(255),
  linkedin_url VARCHAR(255),
  github_url VARCHAR(255)
) ENGINE=InnoDB;

-- ========================
-- ROLE & PERMISSION
-- ========================
CREATE TABLE vai_tro (
  id INT AUTO_INCREMENT PRIMARY KEY,
  ten VARCHAR(50) UNIQUE NOT NULL,
  mo_ta TEXT
) ENGINE=InnoDB;

CREATE TABLE quyen (
  id INT AUTO_INCREMENT PRIMARY KEY,
  ten VARCHAR(50) UNIQUE NOT NULL,
  mo_ta TEXT
) ENGINE=InnoDB;

CREATE TABLE vai_tro_quyen (
  vai_tro_id INT,
  quyen_id INT,
  PRIMARY KEY (vai_tro_id, quyen_id),
  FOREIGN KEY (vai_tro_id) REFERENCES vai_tro(id) ON DELETE CASCADE,
  FOREIGN KEY (quyen_id) REFERENCES quyen(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE nguoi_dung_vai_tro (
  nguoi_dung_id INT,
  vai_tro_id INT,
  thoi_gian_gan DATETIME DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (nguoi_dung_id, vai_tro_id),
  FOREIGN KEY (nguoi_dung_id) REFERENCES nguoi_dung(id) ON DELETE CASCADE,
  FOREIGN KEY (vai_tro_id) REFERENCES vai_tro(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ========================
-- DANH MUC
-- ========================
CREATE TABLE danh_muc (
  id INT AUTO_INCREMENT PRIMARY KEY,
  ten VARCHAR(100) NOT NULL
) ENGINE=InnoDB;

-- ========================
-- KHOA HOC
-- ========================
CREATE TABLE khoa_hoc (
  id INT AUTO_INCREMENT PRIMARY KEY,
  tieu_de VARCHAR(255) NOT NULL,
  giang_vien_id INT NOT NULL,
  danh_muc_id INT,
  gia DECIMAL(10,2) NOT NULL,
  so_luong_toi_da INT NOT NULL,
  so_luong_da_dang_ky INT DEFAULT 0,
  danh_gia DECIMAL(3,1),
  anh_thumbnail VARCHAR(255),
  mo_ta TEXT,
  trang_thai ENUM('draft','pending','approved','rejected') DEFAULT 'draft',
  ngay_tao DATETIME DEFAULT CURRENT_TIMESTAMP,

  INDEX (giang_vien_id),
  INDEX (danh_muc_id),

  FOREIGN KEY (giang_vien_id) REFERENCES nguoi_dung(id),
  FOREIGN KEY (danh_muc_id) REFERENCES danh_muc(id)
) ENGINE=InnoDB;

-- ========================
-- CHUONG & BAI HOC
-- ========================
CREATE TABLE chuong_hoc (
  id INT AUTO_INCREMENT PRIMARY KEY,
  khoa_hoc_id INT NOT NULL,
  tieu_de VARCHAR(255) NOT NULL,
  thu_tu INT NOT NULL,

  FOREIGN KEY (khoa_hoc_id) REFERENCES khoa_hoc(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE bai_hoc (
  id INT AUTO_INCREMENT PRIMARY KEY,
  chuong_hoc_id INT NOT NULL,
  tieu_de VARCHAR(255) NOT NULL,
  mo_ta TEXT,
  video_url VARCHAR(255),
  thoi_luong VARCHAR(50),
  tong_quan TEXT,

  FOREIGN KEY (chuong_hoc_id) REFERENCES chuong_hoc(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ========================
-- TAI LIEU
-- ========================
CREATE TABLE tai_lieu (
  id INT AUTO_INCREMENT PRIMARY KEY,
  bai_hoc_id INT,
  tieu_de VARCHAR(255) NOT NULL,
  loai VARCHAR(50),
  kich_thuoc VARCHAR(50),
  url VARCHAR(255) NOT NULL,

  FOREIGN KEY (bai_hoc_id) REFERENCES bai_hoc(id)
) ENGINE=InnoDB;

-- ========================
-- DANG KY KHOA HOC
-- ========================
CREATE TABLE dang_ky_khoa_hoc (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nguoi_dung_id INT NOT NULL,
  khoa_hoc_id INT NOT NULL,
  ngay_dang_ky DATETIME DEFAULT CURRENT_TIMESTAMP,

  UNIQUE (nguoi_dung_id, khoa_hoc_id),

  FOREIGN KEY (nguoi_dung_id) REFERENCES nguoi_dung(id) ON DELETE CASCADE,
  FOREIGN KEY (khoa_hoc_id) REFERENCES khoa_hoc(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ========================
-- TIEN DO (VIDEO)
-- ========================
CREATE TABLE tien_do_bai_hoc (
  nguoi_dung_id INT,
  bai_hoc_id INT,
  phan_tram_xem INT DEFAULT 0,
  da_hoan_thanh TINYINT(1) DEFAULT 0,
  ngay_hoan_thanh DATETIME,

  PRIMARY KEY (nguoi_dung_id, bai_hoc_id),

  FOREIGN KEY (nguoi_dung_id) REFERENCES nguoi_dung(id) ON DELETE CASCADE,
  FOREIGN KEY (bai_hoc_id) REFERENCES bai_hoc(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ========================
-- BAI TAP
-- ========================
CREATE TABLE bai_tap (
  id INT AUTO_INCREMENT PRIMARY KEY,
  khoa_hoc_id INT NOT NULL,
  tieu_de VARCHAR(255) NOT NULL,
  mo_ta TEXT NOT NULL,
  han_nop DATETIME,
  diem_toi_da INT,

  FOREIGN KEY (khoa_hoc_id) REFERENCES khoa_hoc(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE nop_bai (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nguoi_dung_id INT,
  bai_tap_id INT,
  file_url VARCHAR(255) NOT NULL,
  thoi_gian_nop DATETIME DEFAULT CURRENT_TIMESTAMP,
  diem DECIMAL(4,2),
  nhan_xet TEXT,

  UNIQUE (nguoi_dung_id, bai_tap_id),

  FOREIGN KEY (nguoi_dung_id) REFERENCES nguoi_dung(id),
  FOREIGN KEY (bai_tap_id) REFERENCES bai_tap(id)
) ENGINE=InnoDB;

-- ========================
-- KIEM TRA
-- ========================
CREATE TABLE bai_kiem_tra (
  id INT AUTO_INCREMENT PRIMARY KEY,
  khoa_hoc_id INT,
  giang_vien_id INT,
  tieu_de VARCHAR(255) NOT NULL,
  mo_ta TEXT NOT NULL,
  thoi_gian INT,
  diem_dat INT,
  so_lan_lam INT DEFAULT 1,
  tron_cau_hoi TINYINT(1) DEFAULT 1,
  tron_dap_an TINYINT(1) DEFAULT 1,
  ngay_tao DATETIME DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY (khoa_hoc_id) REFERENCES khoa_hoc(id),
  FOREIGN KEY (giang_vien_id) REFERENCES nguoi_dung(id)
) ENGINE=InnoDB;

CREATE TABLE cau_hoi (
  id INT AUTO_INCREMENT PRIMARY KEY,
  bai_kiem_tra_id INT,
  noi_dung TEXT NOT NULL,
  loai VARCHAR(50),
  diem INT DEFAULT 1,

  FOREIGN KEY (bai_kiem_tra_id) REFERENCES bai_kiem_tra(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE lua_chon (
  id INT AUTO_INCREMENT PRIMARY KEY,
  cau_hoi_id INT,
  noi_dung VARCHAR(255) NOT NULL,
  la_dap_an_dung TINYINT(1) DEFAULT 0,

  FOREIGN KEY (cau_hoi_id) REFERENCES cau_hoi(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE lan_lam_bai (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nguoi_dung_id INT,
  bai_kiem_tra_id INT,
  bat_dau DATETIME,
  hoan_thanh DATETIME,
  diem INT,
  tong_diem INT,
  dat TINYINT(1),
  so_lan_vi_pham INT DEFAULT 0,
  bi_huy TINYINT(1) DEFAULT 0,

  FOREIGN KEY (nguoi_dung_id) REFERENCES nguoi_dung(id),
  FOREIGN KEY (bai_kiem_tra_id) REFERENCES bai_kiem_tra(id)
) ENGINE=InnoDB;

CREATE TABLE cau_tra_loi (
  id INT AUTO_INCREMENT PRIMARY KEY,
  lan_lam_id INT,
  cau_hoi_id INT,
  cau_tra_loi VARCHAR(255),
  dung TINYINT(1),

  FOREIGN KEY (lan_lam_id) REFERENCES lan_lam_bai(id) ON DELETE CASCADE,
  FOREIGN KEY (cau_hoi_id) REFERENCES cau_hoi(id)
) ENGINE=InnoDB;

-- ========================
-- DON HANG & THANH TOAN (QR TINH)
-- ========================
CREATE TABLE don_hang (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nguoi_dung_id INT,
  ngay_dat DATETIME DEFAULT CURRENT_TIMESTAMP,
  tong_tien DECIMAL(10,2) NOT NULL,
  trang_thai ENUM('cho_xac_nhan','da_thanh_toan','that_bai') DEFAULT 'cho_xac_nhan',

  FOREIGN KEY (nguoi_dung_id) REFERENCES nguoi_dung(id)
) ENGINE=InnoDB;

CREATE TABLE chi_tiet_don_hang (
  id INT AUTO_INCREMENT PRIMARY KEY,
  don_hang_id INT,
  khoa_hoc_id INT,
  gia_tai_thoi_diem DECIMAL(10,2) NOT NULL,

  FOREIGN KEY (don_hang_id) REFERENCES don_hang(id) ON DELETE CASCADE,
  FOREIGN KEY (khoa_hoc_id) REFERENCES khoa_hoc(id)
) ENGINE=InnoDB;

CREATE TABLE thanh_toan (
  id INT AUTO_INCREMENT PRIMARY KEY,
  don_hang_id INT,
  so_tien DECIMAL(10,2) NOT NULL,
  anh_chuyen_khoan VARCHAR(255),
  da_xac_nhan TINYINT(1) DEFAULT 0,
  hoa_hong_admin DECIMAL(10,2),
  hoa_hong_giang_vien DECIMAL(10,2),
  ngay_thanh_toan DATETIME DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY (don_hang_id) REFERENCES don_hang(id)
) ENGINE=InnoDB;

-- ========================
-- THONG BAO
-- ========================
CREATE TABLE thong_bao (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nguoi_dung_id INT,
  tieu_de VARCHAR(255),
  noi_dung TEXT,
  da_doc TINYINT(1) DEFAULT 0,
  ngay_tao DATETIME DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY (nguoi_dung_id) REFERENCES nguoi_dung(id)
) ENGINE=InnoDB;

-- ========================
-- BINH LUAN
-- ========================
CREATE TABLE binh_luan (
  id INT AUTO_INCREMENT PRIMARY KEY,
  bai_hoc_id INT,
  nguoi_dung_id INT,
  parent_id INT NULL,
  noi_dung TEXT NOT NULL,
  ngay_tao DATETIME DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY (bai_hoc_id) REFERENCES bai_hoc(id),
  FOREIGN KEY (nguoi_dung_id) REFERENCES nguoi_dung(id),
  FOREIGN KEY (parent_id) REFERENCES binh_luan(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ========================
-- CHUNG CHI
-- ========================
CREATE TABLE chung_chi (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nguoi_dung_id INT,
  khoa_hoc_id INT,
  ten VARCHAR(255),
  ngay_cap DATETIME DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY (nguoi_dung_id) REFERENCES nguoi_dung(id),
  FOREIGN KEY (khoa_hoc_id) REFERENCES khoa_hoc(id)
) ENGINE=InnoDB;

-- ========================
-- BAO CAO
-- ========================
CREATE TABLE bao_cao (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nguoi_bao_cao_id INT,
  loai VARCHAR(50),
  doi_tuong_id INT,
  ly_do TEXT,
  trang_thai VARCHAR(50),
  ngay_tao DATETIME DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY (nguoi_bao_cao_id) REFERENCES nguoi_dung(id)
) ENGINE=InnoDB;

-- ========================
-- AUDIT LOG (LOGIN)
-- ========================
CREATE TABLE audit_log (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nguoi_dung_id INT,
  hanh_dong VARCHAR(100),
  ip_address VARCHAR(50),
  user_agent TEXT,
  thoi_gian DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ========================
-- FORUM
-- ========================
CREATE TABLE forum_chu_de (
  id INT AUTO_INCREMENT PRIMARY KEY,
  tieu_de VARCHAR(255),
  nguoi_tao_id INT,
  ngay_tao DATETIME DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY (nguoi_tao_id) REFERENCES nguoi_dung(id)
) ENGINE=InnoDB;

CREATE TABLE forum_bai_viet (
  id INT AUTO_INCREMENT PRIMARY KEY,
  chu_de_id INT,
  nguoi_dung_id INT,
  noi_dung TEXT,
  parent_id INT NULL,
  ngay_tao DATETIME DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY (chu_de_id) REFERENCES forum_chu_de(id),
  FOREIGN KEY (nguoi_dung_id) REFERENCES nguoi_dung(id),
  FOREIGN KEY (parent_id) REFERENCES forum_bai_viet(id) ON DELETE SET NULL
) ENGINE=InnoDB;