use granat_v2;

insert into service_categories (id, name, sort_order) values
(1, 'Терапия', 1),
(2, 'Ортопедия', 2);

insert into services
(category_id, name, price_min, price_max, is_published) values
(1, 'Консультация', 500, null, 1),
(1, 'Профессиональная гигиена полости рта', 4000, 5000, 1),
(1, 'Лечение кариеса', 5000, null, 1),
(1, 'Лечение пульпита и периодонтита без установки пломбы', 4000, 6000, 1),
(1, 'Лечение пульпита и периодонтита с установкой пломбы', 9000, 11000, 1),
(1, 'Установка анкерного штифта', 1500, null, 1),
(1, 'Установка стекловолоконного штифта', 2000, null, 1),
(1, 'Профессиональное отбеливание зубов', 0, null, 0),
(2, 'Консультация', 500, null, 1),
(2, 'Съёмное протезирование «под ключ»', 30000, 60000, 1),
(2, 'Несъёмное протезирование «под ключ»', 12000, 28000, 1),
(2, 'Восстановление зуба под коронку', 7000, 8000, 1);


insert into doctors
(last_name, first_name, middle_name, position, specialization, is_published)
values
('Толстых', 'Анна', 'Александровна', 'Врач-стоматолог', 'Терапия, ортопедия', 1);

insert into doctor_services (doctor_id, service_id)
select 1, id from services
where is_published = 1;

insert into clinic_contacts
(id, clinic_name, address, phone, email, additional_info)
values
(1,
'Стоматология ГранАТ',
'г.Истра, переулок Чеховский, д.10А',
'8 (903) 128-32-32',
'stomatologia.granat@gmail.com',
'Приём по предварительной записи');


select * from services;
