
create database granat_v2 character set utf8mb4 collate utf8mb4_unicode_ci;
use granat_v2;


create table service_categories(
    id int primary key auto_increment,
    name varchar(150) not null unique,
    sort_order int not null default 0 check (sort_order >= 0)
);

create table services(
    id int primary key auto_increment,
    category_id int not null,
    name varchar(150) not null,
    description text,
    price_min decimal(10,2) not null,
    price_max decimal(10,2) null,
    is_published boolean not null default false,
    updated_at timestamp not null default current_timestamp on update current_timestamp,
    foreign key (category_id) references service_categories(id) on delete restrict,
    check (price_min >= 0 and (price_max is null or price_max >= price_min)),
    check (is_published in (0,1))
);

create table doctors(
    id int primary key auto_increment,
    last_name varchar(80) not null,
    first_name varchar(80) not null,
    middle_name varchar(80),
    position varchar(150) not null,
    specialization varchar(150) not null,
    education text,
    qualification text,
    accreditation_details text,
    accreditation_valid_until date,
    reception_hours varchar(255),
    photo_url varchar(500),
    is_published boolean not null default false,
    updated_at timestamp not null default current_timestamp on update current_timestamp,
    check (is_published in (0,1))
);


create table doctor_services(
    doctor_id int not null,
    service_id int not null,
    primary key (doctor_id, service_id),
    foreign key (doctor_id) references doctors(id) on delete cascade,
    foreign key (service_id) references services(id) on delete cascade
);


create table clinic_contacts(
    id int primary key default 1,
    clinic_name varchar(255) not null,
    legal_name varchar(255),
    address varchar(255),
    phone varchar(50),
    email varchar(150),
    opening_hours varchar(255),
    directions text,
    ogrn varchar(15),
    additional_info text,
    updated_at timestamp not null default current_timestamp on update current_timestamp,
    check (id = 1)
);


create table admins(
    id int primary key auto_increment,
    login varchar(100) not null unique,
    password_hash varchar(255) not null,
    is_active boolean not null default true,
    created_at timestamp not null default current_timestamp,
    updated_at timestamp not null default current_timestamp on update current_timestamp,
    check (is_active in (0,1))
);


create table posts(
    id int primary key auto_increment,
    type enum('news','promotion') not null,
    title varchar(200) not null,
    body text not null,
    image_url varchar(500),
    published_at datetime,
    starts_at date,
    ends_at date,
    is_published boolean not null default false,
    updated_at timestamp not null default current_timestamp on update current_timestamp,
    check (
        (type = 'news' and starts_at is null and ends_at is null)
        or
        (type = 'promotion' and
         (starts_at is null or ends_at is null or ends_at >= starts_at))
    ),
    check (is_published in (0,1))
);


create table reviews(
    id int primary key auto_increment,
    author_name varchar(100) not null,
    rating int not null,
    review_text text not null,
    status enum('pending','published','rejected') not null default 'pending',
    consent_at datetime not null,
    consent_version varchar(50) not null,
    created_at timestamp not null default current_timestamp,
    check (rating between 1 and 5)
);

create table gallery_images(
    id int primary key auto_increment,
    image_url varchar(500) not null,
    caption varchar(255),
    alt_text varchar(255) not null,
    sort_order int not null default 0 check (sort_order >= 0),
    is_published boolean not null default false,
    check (is_published in (0,1))
);


create table documents(
    id int primary key auto_increment,
    title varchar(200) not null,
    type varchar(80) not null,
    file_url varchar(500) not null,
    description text,
    is_published boolean not null default false,
    updated_at timestamp not null default current_timestamp on update current_timestamp,
    check (is_published in (0,1))
);

create table surveys(
    id int primary key auto_increment,
    information int not null check (information between 1 and 5),
    comfort int not null check (comfort between 1 and 5),
    staff int not null check (staff between 1 and 5),
    satisfaction int not null check (satisfaction between 1 and 5),
    accessibility int check (accessibility between 1 and 5),
    submitted_at timestamp default current_timestamp
);
