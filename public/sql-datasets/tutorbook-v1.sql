-- TutorBook practice data, version 1 (made up). Used by the SQL course
-- (Databases: SQL and PostgreSQL from Queries to Advanced). Never edit a
-- published dataset: changes ship as tutorbook-v2.sql, so graded answers
-- can't shift. Generated once by a seeded script; dates are fixed (no now()).

CREATE TABLE subjects (
  id    integer PRIMARY KEY,
  name  text NOT NULL UNIQUE
);

CREATE TABLE tutors (
  id         integer PRIMARY KEY,
  name       text NOT NULL,
  email      text NOT NULL UNIQUE,
  city       text NOT NULL,
  level      smallint NOT NULL CHECK (level BETWEEN 1 AND 3),
  rate       integer NOT NULL CHECK (rate > 0),  -- per hour, in thousand rupiah
  joined_on  date NOT NULL
);

CREATE TABLE tutor_subjects (
  tutor_id    integer NOT NULL REFERENCES tutors (id),
  subject_id  integer NOT NULL REFERENCES subjects (id),
  PRIMARY KEY (tutor_id, subject_id)
);

CREATE TABLE students (
  id           integer PRIMARY KEY,
  name         text NOT NULL,
  email        text UNIQUE,                       -- some students have none yet
  city         text,
  grade        smallint CHECK (grade BETWEEN 7 AND 12),
  referred_by  integer REFERENCES students (id),  -- the student who invited them
  joined_on    date NOT NULL
);

CREATE TABLE slots (
  id         integer PRIMARY KEY,
  tutor_id   integer NOT NULL REFERENCES tutors (id),
  starts_at  timestamp NOT NULL,
  minutes    integer NOT NULL DEFAULT 60,
  UNIQUE (tutor_id, starts_at)
);

CREATE TABLE bookings (
  id          integer PRIMARY KEY,
  slot_id     integer NOT NULL UNIQUE REFERENCES slots (id),
  student_id  integer NOT NULL REFERENCES students (id),
  subject_id  integer NOT NULL REFERENCES subjects (id),
  status      text NOT NULL CHECK (status IN ('booked', 'done', 'cancelled')),
  booked_at   timestamp NOT NULL
);

CREATE TABLE payments (
  id          integer PRIMARY KEY,
  booking_id  integer NOT NULL REFERENCES bookings (id),
  amount      numeric(10, 2) NOT NULL,
  method      text NOT NULL,
  paid_on     date NOT NULL
);

CREATE TABLE reviews (
  id          integer PRIMARY KEY,
  booking_id  integer NOT NULL UNIQUE REFERENCES bookings (id),
  stars       smallint NOT NULL CHECK (stars BETWEEN 1 AND 5),
  comment     text
);

INSERT INTO subjects (id, name) VALUES
  (1, 'Maths'),
  (2, 'Physics'),
  (3, 'Chemistry'),
  (4, 'Biology'),
  (5, 'English'),
  (6, 'Python');

INSERT INTO tutors (id, name, email, city, level, rate, joined_on) VALUES
  (1, 'Rina Wijaya', 'rina@tutorbook.test', 'Bandung', 3, 150, '2024-02-12'),
  (2, 'Budi Santoso', 'budi@tutorbook.test', 'Jakarta', 2, 120, '2024-06-03'),
  (3, 'Sari Lestari', 'sari@tutorbook.test', 'Surabaya', 2, 110, '2025-01-20'),
  (4, 'Dewi Anggraini', 'dewi@tutorbook.test', 'Bandung', 1, 80, '2025-08-15'),
  (5, 'Andi Pratama', 'andi@tutorbook.test', 'Jakarta', 3, 175, '2023-09-01'),
  (6, 'Maya Kusuma', 'maya@tutorbook.test', 'Yogyakarta', 1, 75, '2026-03-10'),
  (7, 'Fajar Nugroho', 'fajar@tutorbook.test', 'Jakarta', 2, 130, '2025-05-05'),
  (8, 'Lina Hartono', 'lina@tutorbook.test', 'Surabaya', 2, 95, '2026-07-21');

INSERT INTO tutor_subjects (tutor_id, subject_id) VALUES
  (1, 1),
  (1, 2),
  (2, 1),
  (2, 6),
  (3, 5),
  (4, 3),
  (4, 4),
  (5, 2),
  (5, 1),
  (5, 3),
  (6, 5),
  (6, 4),
  (7, 6);

INSERT INTO students (id, name, email, city, grade, referred_by, joined_on) VALUES
  (1, 'Aditya Utami', 'aditya1@mail.test', 'Yogyakarta', 12, NULL, '2025-08-24'),
  (2, 'Bella Purnama', 'bella2@mail.test', 'Jakarta', 11, NULL, '2025-09-16'),
  (3, 'Citra Permata', 'citra3@mail.test', 'Semarang', 10, NULL, '2025-10-09'),
  (4, 'Dimas Gunawan', 'dimas4@mail.test', 'Surabaya', 9, NULL, '2025-11-01'),
  (5, 'Eka Ramadhan', NULL, 'Bandung', 8, NULL, '2025-11-24'),
  (6, 'Farah Hakim', 'farah6@mail.test', 'Yogyakarta', 7, NULL, '2025-12-17'),
  (7, 'Galih Maharani', 'galih7@mail.test', 'Jakarta', 12, 6, '2026-01-09'),
  (8, 'Hana Saputra', 'hana8@mail.test', 'Semarang', 11, 3, '2026-02-01'),
  (9, 'Intan Siregar', 'intan9@mail.test', NULL, 10, NULL, '2026-02-24'),
  (10, 'Joko Setiawan', 'joko10@mail.test', 'Bandung', 9, 6, '2026-03-19'),
  (11, 'Kevin Halim', 'kevin11@mail.test', 'Yogyakarta', 8, 6, '2026-04-11'),
  (12, 'Laras Utami', NULL, 'Jakarta', 7, NULL, '2026-05-04'),
  (13, 'Mira Purnama', 'mira13@mail.test', 'Semarang', 12, 6, '2026-05-27'),
  (14, 'Nanda Permata', 'nanda14@mail.test', 'Surabaya', 11, 3, '2026-06-19'),
  (15, 'Oki Gunawan', 'oki15@mail.test', 'Bandung', 10, NULL, '2026-07-12'),
  (16, 'Putri Ramadhan', 'putri16@mail.test', 'Yogyakarta', 9, 6, '2026-08-04'),
  (17, 'Raka Hakim', 'raka17@mail.test', NULL, 8, 2, '2026-08-27'),
  (18, 'Salsa Maharani', 'salsa18@mail.test', 'Semarang', 7, NULL, '2026-09-19'),
  (19, 'Tegar Saputra', NULL, 'Surabaya', 12, 6, '2025-08-18'),
  (20, 'Ulfa Siregar', 'ulfa20@mail.test', 'Bandung', 11, 2, '2025-09-10'),
  (21, 'Vina Setiawan', 'vina21@mail.test', 'Yogyakarta', NULL, NULL, '2025-10-03'),
  (22, 'Wahyu Halim', 'wahyu22@mail.test', 'Jakarta', 9, 2, '2025-10-26');

INSERT INTO slots (id, tutor_id, starts_at, minutes) VALUES
  (1, 2, '2026-11-02 15:00', 60),
  (2, 4, '2026-11-02 16:00', 90),
  (3, 3, '2026-11-03 15:00', 60),
  (4, 6, '2026-11-03 09:00', 60),
  (5, 3, '2026-11-04 15:00', 60),
  (6, 6, '2026-11-05 09:00', 90),
  (7, 3, '2026-11-06 09:00', 60),
  (8, 4, '2026-11-06 13:00', 60),
  (9, 6, '2026-11-06 13:00', 60),
  (10, 7, '2026-11-06 15:00', 60),
  (11, 4, '2026-11-07 13:00', 60),
  (12, 4, '2026-11-12 09:00', 60),
  (13, 5, '2026-11-12 16:00', 60),
  (14, 7, '2026-11-12 16:00', 90),
  (15, 2, '2026-11-13 19:00', 60),
  (16, 6, '2026-11-13 15:00', 90),
  (17, 5, '2026-11-14 19:00', 60),
  (18, 6, '2026-11-14 10:00', 60),
  (19, 5, '2026-11-16 09:00', 60),
  (20, 5, '2026-11-17 13:00', 60),
  (21, 5, '2026-11-18 13:00', 60),
  (22, 8, '2026-11-18 09:00', 90),
  (23, 5, '2026-11-19 19:00', 60),
  (24, 5, '2026-11-20 16:00', 60),
  (25, 6, '2026-11-20 10:00', 90),
  (26, 7, '2026-11-20 16:00', 60),
  (27, 8, '2026-11-20 13:00', 60),
  (28, 6, '2026-11-21 13:00', 60),
  (29, 7, '2026-11-21 15:00', 90),
  (30, 8, '2026-11-21 16:00', 60),
  (31, 8, '2026-11-23 09:00', 60),
  (32, 1, '2026-11-24 09:00', 90),
  (33, 3, '2026-11-24 13:00', 60),
  (34, 2, '2026-11-26 09:00', 60),
  (35, 6, '2026-11-26 15:00', 60),
  (36, 8, '2026-11-26 13:00', 90),
  (37, 5, '2026-11-27 15:00', 60),
  (38, 2, '2026-11-28 10:00', 60),
  (39, 6, '2026-11-28 19:00', 60),
  (40, 1, '2026-11-30 19:00', 90),
  (41, 2, '2026-11-30 16:00', 60),
  (42, 7, '2026-11-30 13:00', 90),
  (43, 8, '2026-11-30 16:00', 60),
  (44, 3, '2026-12-01 15:00', 60),
  (45, 7, '2026-12-01 16:00', 60),
  (46, 1, '2026-12-02 15:00', 60),
  (47, 4, '2026-12-02 10:00', 90),
  (48, 1, '2026-12-03 13:00', 60),
  (49, 3, '2026-12-03 10:00', 60),
  (50, 2, '2026-12-04 09:00', 60),
  (51, 5, '2026-12-04 16:00', 60),
  (52, 6, '2026-12-05 09:00', 60),
  (53, 8, '2026-12-05 13:00', 60),
  (54, 6, '2026-12-07 16:00', 60),
  (55, 1, '2026-12-08 19:00', 60),
  (56, 3, '2026-12-08 15:00', 60),
  (57, 7, '2026-12-08 15:00', 60),
  (58, 8, '2026-12-08 13:00', 60),
  (59, 8, '2026-12-09 13:00', 60),
  (60, 1, '2026-12-10 13:00', 60),
  (61, 5, '2026-12-10 15:00', 60),
  (62, 3, '2026-12-11 19:00', 60),
  (63, 7, '2026-12-11 19:00', 60),
  (64, 2, '2026-12-12 09:00', 60),
  (65, 3, '2026-12-12 16:00', 60);

INSERT INTO bookings (id, slot_id, student_id, subject_id, status, booked_at) VALUES
  (1, 1, 3, 6, 'done', '2026-10-28 14:00'),
  (2, 3, 11, 5, 'done', '2026-10-29 09:00'),
  (3, 4, 12, 4, 'cancelled', '2026-10-24 04:00'),
  (4, 6, 16, 4, 'done', '2026-10-27 09:00'),
  (5, 7, 18, 5, 'done', '2026-10-27 08:00'),
  (6, 9, 17, 4, 'done', '2026-10-27 05:00'),
  (7, 11, 21, 4, 'done', '2026-11-02 13:00'),
  (8, 12, 15, 4, 'done', '2026-11-03 08:00'),
  (9, 13, 6, 2, 'done', '2026-11-08 08:00'),
  (10, 14, 5, 6, 'done', '2026-11-10 10:00'),
  (11, 15, 2, 1, 'done', '2026-11-06 14:00'),
  (12, 16, 17, 4, 'done', '2026-11-11 15:00'),
  (13, 17, 13, 2, 'done', '2026-11-04 12:00'),
  (14, 18, 11, 4, 'cancelled', '2026-11-07 04:00'),
  (15, 19, 1, 1, 'done', '2026-11-07 04:00'),
  (16, 20, 16, 1, 'done', '2026-11-16 13:00'),
  (17, 24, 10, 3, 'done', '2026-11-16 09:00'),
  (18, 25, 17, 5, 'done', '2026-11-19 10:00'),
  (19, 26, 5, 6, 'done', '2026-11-10 10:00'),
  (20, 33, 11, 5, 'cancelled', '2026-11-18 07:00'),
  (21, 35, 1, 4, 'done', '2026-11-24 10:00'),
  (22, 37, 1, 1, 'done', '2026-11-26 12:00'),
  (23, 39, 12, 4, 'done', '2026-11-22 16:00'),
  (24, 40, 13, 2, 'done', '2026-11-23 11:00'),
  (25, 41, 15, 6, 'cancelled', '2026-11-21 15:00'),
  (26, 42, 7, 6, 'done', '2026-11-27 13:00'),
  (27, 44, 9, 5, 'booked', '2026-11-25 09:00'),
  (28, 45, 12, 6, 'booked', '2026-11-25 14:00'),
  (29, 47, 4, 4, 'booked', '2026-11-22 10:00'),
  (30, 48, 8, 2, 'booked', '2026-11-29 11:00'),
  (31, 49, 15, 5, 'cancelled', '2026-11-27 06:00'),
  (32, 50, 7, 6, 'booked', '2026-11-26 03:00'),
  (33, 51, 11, 2, 'booked', '2026-11-24 08:00'),
  (34, 52, 15, 5, 'booked', '2026-11-29 05:00'),
  (35, 54, 4, 5, 'booked', '2026-12-03 11:00'),
  (36, 55, 3, 2, 'booked', '2026-12-03 14:00'),
  (37, 56, 19, 5, 'booked', '2026-11-30 09:00'),
  (38, 57, 13, 6, 'booked', '2026-12-05 08:00'),
  (39, 61, 15, 3, 'booked', '2026-12-07 11:00'),
  (40, 64, 19, 6, 'booked', '2026-12-02 05:00'),
  (41, 65, 2, 5, 'booked', '2026-12-10 15:00');

INSERT INTO payments (id, booking_id, amount, method, paid_on) VALUES
  (1, 1, 120000.00, 'transfer', '2026-11-03'),
  (2, 2, 110000.00, 'transfer', '2026-11-03'),
  (3, 5, 110000.00, 'e-wallet', '2026-11-08'),
  (4, 6, 75000.00, 'transfer', '2026-11-09'),
  (5, 7, 80000.00, 'transfer', '2026-11-11'),
  (6, 8, 80000.00, 'e-wallet', '2026-11-17'),
  (7, 9, 175000.00, 'e-wallet', '2026-11-17'),
  (8, 10, 195000.00, 'transfer', '2026-11-18'),
  (9, 11, 120000.00, 'cash', '2026-11-18'),
  (10, 12, 112500.00, 'cash', '2026-11-16'),
  (11, 13, 175000.00, 'e-wallet', '2026-11-17'),
  (12, 15, 175000.00, 'transfer', '2026-11-16'),
  (13, 18, 112500.00, 'transfer', '2026-11-24'),
  (14, 19, 130000.00, 'transfer', '2026-11-22'),
  (15, 21, 75000.00, 'transfer', '2026-11-27'),
  (16, 23, 75000.00, 'cash', '2026-11-28'),
  (17, 24, 225000.00, 'transfer', '2026-12-05'),
  (18, 26, 195000.00, 'transfer', '2026-12-05');

INSERT INTO reviews (id, booking_id, stars, comment) VALUES
  (1, 2, 4, NULL),
  (2, 4, 3, 'Good, but a bit fast.'),
  (3, 6, 5, 'Lots of practice questions.'),
  (4, 9, 2, 'We ran out of time.'),
  (5, 10, 4, 'We ran out of time.'),
  (6, 11, 4, 'Patient and friendly.'),
  (7, 12, 4, 'Lots of practice questions.'),
  (8, 15, 4, 'We ran out of time.'),
  (9, 16, 5, 'Lots of practice questions.'),
  (10, 17, 5, 'Patient and friendly.'),
  (11, 18, 4, 'Good, but a bit fast.'),
  (12, 19, 5, 'Very clear explanations.'),
  (13, 21, 2, NULL),
  (14, 22, 4, NULL),
  (15, 23, 4, NULL),
  (16, 24, 5, 'We ran out of time.');
