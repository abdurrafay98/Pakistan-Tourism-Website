-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3307
-- Generation Time: Jun 14, 2026 at 01:00 PM
-- Server version: 10.10.2-MariaDB
-- PHP Version: 8.0.26

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `tourism_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `airlines`
--

DROP TABLE IF EXISTS `airlines`;
CREATE TABLE IF NOT EXISTS `airlines` (
  `airline_id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` varchar(150) NOT NULL,
  `iata_code` char(2) DEFAULT NULL,
  `logo_url` varchar(255) DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  PRIMARY KEY (`airline_id`)
) ENGINE=MyISAM AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `airlines`
--

INSERT INTO `airlines` (`airline_id`, `name`, `iata_code`, `logo_url`, `is_active`) VALUES
(1, 'Emirates', 'EK', NULL, 1),
(2, 'Air France', 'AF', NULL, 1),
(3, 'Japan Airlines', 'JL', NULL, 1),
(4, 'American Airlines', 'AA', NULL, 1),
(5, 'Turkish Airlines', 'TK', NULL, 1);

-- --------------------------------------------------------

--
-- Table structure for table `airports`
--

DROP TABLE IF EXISTS `airports`;
CREATE TABLE IF NOT EXISTS `airports` (
  `airport_id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `country_id` int(10) UNSIGNED NOT NULL,
  `name` varchar(200) NOT NULL,
  `city` varchar(100) NOT NULL,
  `iata_code` char(3) NOT NULL,
  PRIMARY KEY (`airport_id`),
  UNIQUE KEY `iata_code` (`iata_code`),
  KEY `country_id` (`country_id`)
) ENGINE=MyISAM AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `airports`
--

INSERT INTO `airports` (`airport_id`, `country_id`, `name`, `city`, `iata_code`) VALUES
(1, 1, 'Dubai International Airport', 'Dubai', 'DXB'),
(2, 2, 'Charles de Gaulle Airport', 'Paris', 'CDG'),
(3, 3, 'Tokyo Narita International Airport', 'Tokyo', 'NRT'),
(4, 4, 'John F. Kennedy International Airport', 'New York', 'JFK'),
(5, 5, 'Leonardo da Vinci–Fiumicino Airport', 'Rome', 'FCO'),
(6, 6, 'Suvarnabhumi Airport', 'Bangkok', 'BKK'),
(7, 7, 'Sydney Kingsford Smith Airport', 'Sydney', 'SYD'),
(8, 8, 'Istanbul Airport', 'Istanbul', 'IST');

-- --------------------------------------------------------

--
-- Table structure for table `cars`
--

DROP TABLE IF EXISTS `cars`;
CREATE TABLE IF NOT EXISTS `cars` (
  `car_id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `destination_id` int(10) UNSIGNED NOT NULL,
  `category_id` int(10) UNSIGNED NOT NULL,
  `make` varchar(80) NOT NULL,
  `model` varchar(80) NOT NULL,
  `year` year(4) NOT NULL,
  `color` varchar(50) DEFAULT NULL,
  `plate_number` varchar(20) NOT NULL,
  `seats` tinyint(3) UNSIGNED NOT NULL DEFAULT 5,
  `transmission` enum('automatic','manual') NOT NULL DEFAULT 'automatic',
  `fuel_type` enum('petrol','diesel','electric','hybrid') NOT NULL DEFAULT 'petrol',
  `price_per_day` decimal(10,2) NOT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `features` text DEFAULT NULL,
  `is_available` tinyint(1) NOT NULL DEFAULT 1,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  PRIMARY KEY (`car_id`),
  UNIQUE KEY `plate_number` (`plate_number`),
  KEY `category_id` (`category_id`),
  KEY `idx_cars_destination` (`destination_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `car_categories`
--

DROP TABLE IF EXISTS `car_categories`;
CREATE TABLE IF NOT EXISTS `car_categories` (
  `category_id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` varchar(80) NOT NULL,
  `description` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`category_id`)
) ENGINE=MyISAM AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `car_categories`
--

INSERT INTO `car_categories` (`category_id`, `name`, `description`) VALUES
(1, 'Economy', 'Budget-friendly compact cars ideal for city driving'),
(2, 'Standard', 'Mid-size comfortable vehicles for all occasions'),
(3, 'SUV', 'Spacious sport utility vehicles for families or groups'),
(4, 'Luxury', 'Premium vehicles with top-tier comfort and features'),
(5, 'Minivan', 'Large capacity vans suitable for group travel');

-- --------------------------------------------------------

--
-- Table structure for table `car_rentals`
--

DROP TABLE IF EXISTS `car_rentals`;
CREATE TABLE IF NOT EXISTS `car_rentals` (
  `rental_id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` int(10) UNSIGNED NOT NULL,
  `car_id` int(10) UNSIGNED NOT NULL,
  `pickup_date` date NOT NULL,
  `return_date` date NOT NULL,
  `pickup_location` varchar(200) NOT NULL,
  `return_location` varchar(200) NOT NULL,
  `num_days` tinyint(3) UNSIGNED NOT NULL,
  `price_per_day` decimal(10,2) NOT NULL,
  `total_amount` decimal(10,2) NOT NULL,
  `driver_name` varchar(100) DEFAULT NULL,
  `driver_license` varchar(50) DEFAULT NULL,
  `special_requests` text DEFAULT NULL,
  `status` enum('pending','confirmed','picked_up','returned','cancelled') NOT NULL DEFAULT 'pending',
  `booked_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`rental_id`),
  KEY `car_id` (`car_id`),
  KEY `idx_car_rentals_user` (`user_id`),
  KEY `idx_car_rentals_dates` (`pickup_date`,`return_date`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `contact_messages`
--

DROP TABLE IF EXISTS `contact_messages`;
CREATE TABLE IF NOT EXISTS `contact_messages` (
  `message_id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` int(10) UNSIGNED DEFAULT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `subject` varchar(200) DEFAULT NULL,
  `message` text NOT NULL,
  `is_read` tinyint(1) NOT NULL DEFAULT 0,
  `replied_at` datetime DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`message_id`),
  KEY `user_id` (`user_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `countries`
--

DROP TABLE IF EXISTS `countries`;
CREATE TABLE IF NOT EXISTS `countries` (
  `country_id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `country_code` char(2) NOT NULL,
  `continent` varchar(50) DEFAULT NULL,
  PRIMARY KEY (`country_id`),
  UNIQUE KEY `name` (`name`),
  UNIQUE KEY `country_code` (`country_code`)
) ENGINE=MyISAM AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `countries`
--

INSERT INTO `countries` (`country_id`, `name`, `country_code`, `continent`) VALUES
(1, 'United Arab Emirates', 'AE', 'Asia'),
(2, 'France', 'FR', 'Europe'),
(3, 'Japan', 'JP', 'Asia'),
(4, 'United States', 'US', 'North America'),
(5, 'Italy', 'IT', 'Europe'),
(6, 'Thailand', 'TH', 'Asia'),
(7, 'Australia', 'AU', 'Oceania'),
(8, 'Turkey', 'TR', 'Europe/Asia');

-- --------------------------------------------------------

--
-- Table structure for table `destinations`
--

DROP TABLE IF EXISTS `destinations`;
CREATE TABLE IF NOT EXISTS `destinations` (
  `destination_id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `country_id` int(10) UNSIGNED NOT NULL,
  `name` varchar(150) NOT NULL,
  `city` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `highlights` text DEFAULT NULL,
  `climate` varchar(100) DEFAULT NULL,
  `best_time` varchar(100) DEFAULT NULL,
  `cover_image` varchar(255) DEFAULT NULL,
  `is_featured` tinyint(1) NOT NULL DEFAULT 0,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`destination_id`),
  KEY `idx_destinations_country` (`country_id`)
) ENGINE=MyISAM AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `destinations`
--

INSERT INTO `destinations` (`destination_id`, `country_id`, `name`, `city`, `description`, `highlights`, `climate`, `best_time`, `cover_image`, `is_featured`, `is_active`, `created_at`) VALUES
(1, 1, 'Dubai City', 'Dubai', 'The jewel of the Middle East, blending ultra-modern skyscrapers with rich Arabian heritage.', NULL, NULL, 'Nov – Mar', NULL, 1, 1, '2026-06-13 21:00:39'),
(2, 2, 'Paris', 'Paris', 'The City of Light — iconic Eiffel Tower, world-class art, and unbeatable cuisine.', NULL, NULL, 'Apr – Jun', NULL, 1, 1, '2026-06-13 21:00:39'),
(3, 3, 'Tokyo', 'Tokyo', 'A mesmerising fusion of ancient temples, neon districts, cherry blossoms and tech innovation.', NULL, NULL, 'Mar – May', NULL, 1, 1, '2026-06-13 21:00:39'),
(4, 4, 'New York City', 'New York', 'The city that never sleeps — Times Square, Central Park, Broadway, and endless culture.', NULL, NULL, 'Apr – Jun', NULL, 1, 1, '2026-06-13 21:00:39'),
(5, 5, 'Rome', 'Rome', 'The Eternal City — Colosseum, Vatican, and centuries of art embedded in every cobblestone.', NULL, NULL, 'Apr – Jun', NULL, 0, 1, '2026-06-13 21:00:39'),
(6, 6, 'Bangkok', 'Bangkok', 'Vibrant street life, ornate temples, bustling markets, and incredible street food.', NULL, NULL, 'Nov – Feb', NULL, 0, 1, '2026-06-13 21:00:39'),
(7, 7, 'Sydney', 'Sydney', 'Iconic harbour city famous for the Opera House, Bondi Beach, and a laid-back outdoor lifestyle.', NULL, NULL, 'Sep – Nov', NULL, 0, 1, '2026-06-13 21:00:39'),
(8, 8, 'Istanbul', 'Istanbul', 'Where East meets West — stunning mosques, the Grand Bazaar, and Bosphorus cruises.', NULL, NULL, 'Apr – May', NULL, 0, 1, '2026-06-13 21:00:39');

-- --------------------------------------------------------

--
-- Table structure for table `destination_images`
--

DROP TABLE IF EXISTS `destination_images`;
CREATE TABLE IF NOT EXISTS `destination_images` (
  `image_id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `destination_id` int(10) UNSIGNED NOT NULL,
  `image_url` varchar(255) NOT NULL,
  `caption` varchar(255) DEFAULT NULL,
  `display_order` tinyint(3) UNSIGNED NOT NULL DEFAULT 0,
  PRIMARY KEY (`image_id`),
  KEY `destination_id` (`destination_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `flights`
--

DROP TABLE IF EXISTS `flights`;
CREATE TABLE IF NOT EXISTS `flights` (
  `flight_id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `airline_id` int(10) UNSIGNED NOT NULL,
  `flight_number` varchar(10) NOT NULL,
  `origin_airport_id` int(10) UNSIGNED NOT NULL,
  `dest_airport_id` int(10) UNSIGNED NOT NULL,
  `departure_datetime` datetime NOT NULL,
  `arrival_datetime` datetime NOT NULL,
  `duration_minutes` smallint(5) UNSIGNED NOT NULL,
  `class` enum('economy','business','first') NOT NULL DEFAULT 'economy',
  `total_seats` smallint(5) UNSIGNED NOT NULL,
  `available_seats` smallint(5) UNSIGNED NOT NULL,
  `base_price` decimal(10,2) NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  PRIMARY KEY (`flight_id`),
  KEY `airline_id` (`airline_id`),
  KEY `dest_airport_id` (`dest_airport_id`),
  KEY `idx_flights_origin_dest` (`origin_airport_id`,`dest_airport_id`),
  KEY `idx_flights_departure` (`departure_datetime`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `flight_bookings`
--

DROP TABLE IF EXISTS `flight_bookings`;
CREATE TABLE IF NOT EXISTS `flight_bookings` (
  `booking_id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` int(10) UNSIGNED NOT NULL,
  `flight_id` int(10) UNSIGNED NOT NULL,
  `trip_type` enum('one_way','round_trip') NOT NULL DEFAULT 'one_way',
  `return_flight_id` int(10) UNSIGNED DEFAULT NULL,
  `num_adults` tinyint(3) UNSIGNED NOT NULL DEFAULT 1,
  `num_children` tinyint(3) UNSIGNED NOT NULL DEFAULT 0,
  `num_infants` tinyint(3) UNSIGNED NOT NULL DEFAULT 0,
  `seat_class` enum('economy','business','first') NOT NULL DEFAULT 'economy',
  `total_amount` decimal(10,2) NOT NULL,
  `status` enum('pending','confirmed','cancelled','boarded','completed') NOT NULL DEFAULT 'pending',
  `booked_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`booking_id`),
  KEY `flight_id` (`flight_id`),
  KEY `return_flight_id` (`return_flight_id`),
  KEY `idx_flight_bookings_user` (`user_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `flight_passengers`
--

DROP TABLE IF EXISTS `flight_passengers`;
CREATE TABLE IF NOT EXISTS `flight_passengers` (
  `passenger_id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `booking_id` int(10) UNSIGNED NOT NULL,
  `first_name` varchar(80) NOT NULL,
  `last_name` varchar(80) NOT NULL,
  `passport_no` varchar(30) DEFAULT NULL,
  `nationality` varchar(80) DEFAULT NULL,
  `date_of_birth` date DEFAULT NULL,
  `passenger_type` enum('adult','child','infant') NOT NULL DEFAULT 'adult',
  `seat_number` varchar(6) DEFAULT NULL,
  PRIMARY KEY (`passenger_id`),
  KEY `booking_id` (`booking_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `hero_slides`
--

DROP TABLE IF EXISTS `hero_slides`;
CREATE TABLE IF NOT EXISTS `hero_slides` (
  `slide_id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `heading` varchar(200) DEFAULT NULL,
  `subheading` varchar(300) DEFAULT NULL,
  `image_url` varchar(255) NOT NULL,
  `cta_text` varchar(80) DEFAULT NULL,
  `cta_link` varchar(255) DEFAULT NULL,
  `display_order` tinyint(3) UNSIGNED NOT NULL DEFAULT 0,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  PRIMARY KEY (`slide_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `hotels`
--

DROP TABLE IF EXISTS `hotels`;
CREATE TABLE IF NOT EXISTS `hotels` (
  `hotel_id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `destination_id` int(10) UNSIGNED NOT NULL,
  `name` varchar(150) NOT NULL,
  `description` text DEFAULT NULL,
  `address` varchar(255) DEFAULT NULL,
  `star_rating` tinyint(3) UNSIGNED NOT NULL DEFAULT 3,
  `check_in_time` time NOT NULL DEFAULT '14:00:00',
  `check_out_time` time NOT NULL DEFAULT '11:00:00',
  `amenities` text DEFAULT NULL,
  `cover_image` varchar(255) DEFAULT NULL,
  `phone` varchar(30) DEFAULT NULL,
  `email` varchar(150) DEFAULT NULL,
  `website` varchar(255) DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`hotel_id`),
  KEY `idx_hotels_destination` (`destination_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `hotel_bookings`
--

DROP TABLE IF EXISTS `hotel_bookings`;
CREATE TABLE IF NOT EXISTS `hotel_bookings` (
  `booking_id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` int(10) UNSIGNED NOT NULL,
  `room_type_id` int(10) UNSIGNED NOT NULL,
  `check_in_date` date NOT NULL,
  `check_out_date` date NOT NULL,
  `num_adults` tinyint(3) UNSIGNED NOT NULL DEFAULT 1,
  `num_children` tinyint(3) UNSIGNED NOT NULL DEFAULT 0,
  `num_rooms` tinyint(3) UNSIGNED NOT NULL DEFAULT 1,
  `total_nights` tinyint(3) UNSIGNED NOT NULL,
  `price_per_night` decimal(10,2) NOT NULL,
  `total_amount` decimal(10,2) NOT NULL,
  `special_requests` text DEFAULT NULL,
  `status` enum('pending','confirmed','checked_in','checked_out','cancelled') NOT NULL DEFAULT 'pending',
  `booked_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`booking_id`),
  KEY `room_type_id` (`room_type_id`),
  KEY `idx_hotel_bookings_user` (`user_id`),
  KEY `idx_hotel_bookings_dates` (`check_in_date`,`check_out_date`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `hotel_images`
--

DROP TABLE IF EXISTS `hotel_images`;
CREATE TABLE IF NOT EXISTS `hotel_images` (
  `image_id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `hotel_id` int(10) UNSIGNED NOT NULL,
  `image_url` varchar(255) NOT NULL,
  `caption` varchar(255) DEFAULT NULL,
  `display_order` tinyint(3) UNSIGNED NOT NULL DEFAULT 0,
  PRIMARY KEY (`image_id`),
  KEY `hotel_id` (`hotel_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `newsletter_subscribers`
--

DROP TABLE IF EXISTS `newsletter_subscribers`;
CREATE TABLE IF NOT EXISTS `newsletter_subscribers` (
  `subscriber_id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `email` varchar(150) NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `subscribed_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`subscriber_id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `package_bookings`
--

DROP TABLE IF EXISTS `package_bookings`;
CREATE TABLE IF NOT EXISTS `package_bookings` (
  `booking_id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` int(10) UNSIGNED NOT NULL,
  `package_id` int(10) UNSIGNED NOT NULL,
  `travel_date` date NOT NULL,
  `num_adults` tinyint(3) UNSIGNED NOT NULL DEFAULT 1,
  `num_children` tinyint(3) UNSIGNED NOT NULL DEFAULT 0,
  `total_amount` decimal(10,2) NOT NULL,
  `special_requests` text DEFAULT NULL,
  `status` enum('pending','confirmed','ongoing','completed','cancelled') NOT NULL DEFAULT 'pending',
  `booked_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`booking_id`),
  KEY `package_id` (`package_id`),
  KEY `idx_package_bookings_user` (`user_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `package_images`
--

DROP TABLE IF EXISTS `package_images`;
CREATE TABLE IF NOT EXISTS `package_images` (
  `image_id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `package_id` int(10) UNSIGNED NOT NULL,
  `image_url` varchar(255) NOT NULL,
  `caption` varchar(255) DEFAULT NULL,
  `display_order` tinyint(3) UNSIGNED NOT NULL DEFAULT 0,
  PRIMARY KEY (`image_id`),
  KEY `package_id` (`package_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `password_resets`
--

DROP TABLE IF EXISTS `password_resets`;
CREATE TABLE IF NOT EXISTS `password_resets` (
  `reset_id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` int(10) UNSIGNED NOT NULL,
  `token` varchar(255) NOT NULL,
  `expires_at` datetime NOT NULL,
  `used` tinyint(1) NOT NULL DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`reset_id`),
  KEY `user_id` (`user_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `payments`
--

DROP TABLE IF EXISTS `payments`;
CREATE TABLE IF NOT EXISTS `payments` (
  `payment_id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` int(10) UNSIGNED NOT NULL,
  `hotel_booking_id` int(10) UNSIGNED DEFAULT NULL,
  `flight_booking_id` int(10) UNSIGNED DEFAULT NULL,
  `car_rental_id` int(10) UNSIGNED DEFAULT NULL,
  `package_booking_id` int(10) UNSIGNED DEFAULT NULL,
  `amount` decimal(10,2) NOT NULL,
  `currency` char(3) NOT NULL DEFAULT 'USD',
  `payment_method` enum('credit_card','debit_card','paypal','bank_transfer','cash') NOT NULL,
  `transaction_id` varchar(100) DEFAULT NULL,
  `status` enum('pending','completed','failed','refunded') NOT NULL DEFAULT 'pending',
  `paid_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`payment_id`),
  UNIQUE KEY `transaction_id` (`transaction_id`),
  KEY `hotel_booking_id` (`hotel_booking_id`),
  KEY `flight_booking_id` (`flight_booking_id`),
  KEY `car_rental_id` (`car_rental_id`),
  KEY `package_booking_id` (`package_booking_id`),
  KEY `idx_payments_user` (`user_id`),
  KEY `idx_payments_status` (`status`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `reviews`
--

DROP TABLE IF EXISTS `reviews`;
CREATE TABLE IF NOT EXISTS `reviews` (
  `review_id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` int(10) UNSIGNED NOT NULL,
  `hotel_id` int(10) UNSIGNED DEFAULT NULL,
  `destination_id` int(10) UNSIGNED DEFAULT NULL,
  `package_id` int(10) UNSIGNED DEFAULT NULL,
  `car_id` int(10) UNSIGNED DEFAULT NULL,
  `rating` tinyint(3) UNSIGNED NOT NULL,
  `title` varchar(200) DEFAULT NULL,
  `body` text DEFAULT NULL,
  `is_approved` tinyint(1) NOT NULL DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`review_id`),
  KEY `user_id` (`user_id`),
  KEY `package_id` (`package_id`),
  KEY `car_id` (`car_id`),
  KEY `idx_reviews_hotel` (`hotel_id`),
  KEY `idx_reviews_destination` (`destination_id`)
) ;

-- --------------------------------------------------------

--
-- Table structure for table `room_types`
--

DROP TABLE IF EXISTS `room_types`;
CREATE TABLE IF NOT EXISTS `room_types` (
  `room_type_id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `hotel_id` int(10) UNSIGNED NOT NULL,
  `type_name` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `capacity` tinyint(3) UNSIGNED NOT NULL DEFAULT 2,
  `bed_type` varchar(50) DEFAULT NULL,
  `size_sqm` decimal(6,2) DEFAULT NULL,
  `price_per_night` decimal(10,2) NOT NULL,
  `total_rooms` smallint(5) UNSIGNED NOT NULL DEFAULT 1,
  `amenities` text DEFAULT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `is_available` tinyint(1) NOT NULL DEFAULT 1,
  PRIMARY KEY (`room_type_id`),
  KEY `hotel_id` (`hotel_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `services`
--

DROP TABLE IF EXISTS `services`;
CREATE TABLE IF NOT EXISTS `services` (
  `service_id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `title` varchar(150) NOT NULL,
  `description` text DEFAULT NULL,
  `icon` varchar(100) DEFAULT NULL,
  `display_order` tinyint(3) UNSIGNED NOT NULL DEFAULT 0,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  PRIMARY KEY (`service_id`)
) ENGINE=MyISAM AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `services`
--

INSERT INTO `services` (`service_id`, `title`, `description`, `icon`, `display_order`, `is_active`) VALUES
(1, 'Hotel Booking', 'Find and book the best hotels at unbeatable prices worldwide.', 'FaHotel', 1, 1),
(2, 'Flight Booking', 'Search hundreds of airlines and get the cheapest flights in seconds.', 'FaPlane', 2, 1),
(3, 'Car Rental', 'Rent a car at your destination and explore at your own pace.', 'FaCar', 3, 1),
(4, 'Tour Packages', 'All-inclusive tour packages curated by our travel experts.', 'FaSuitcase', 4, 1),
(5, 'Travel Insurance', 'Stay protected on every journey with our comprehensive travel plans.', 'FaShieldAlt', 5, 1),
(6, '24/7 Support', 'Our dedicated travel support team is always here to help you.', 'FaHeadset', 6, 1);

-- --------------------------------------------------------

--
-- Table structure for table `tour_packages`
--

DROP TABLE IF EXISTS `tour_packages`;
CREATE TABLE IF NOT EXISTS `tour_packages` (
  `package_id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `destination_id` int(10) UNSIGNED NOT NULL,
  `title` varchar(200) NOT NULL,
  `description` text DEFAULT NULL,
  `duration_days` tinyint(3) UNSIGNED NOT NULL,
  `includes` text DEFAULT NULL,
  `excludes` text DEFAULT NULL,
  `itinerary` text DEFAULT NULL,
  `cover_image` varchar(255) DEFAULT NULL,
  `price_per_person` decimal(10,2) NOT NULL,
  `max_group_size` tinyint(3) UNSIGNED NOT NULL DEFAULT 20,
  `is_featured` tinyint(1) NOT NULL DEFAULT 0,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`package_id`),
  KEY `destination_id` (`destination_id`)
) ENGINE=MyISAM AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `tour_packages`
--

INSERT INTO `tour_packages` (`package_id`, `destination_id`, `title`, `description`, `duration_days`, `includes`, `excludes`, `itinerary`, `cover_image`, `price_per_person`, `max_group_size`, `is_featured`, `is_active`, `created_at`) VALUES
(1, 1, 'Dubai Deluxe 5 Days', 'Burj Khalifa, Desert Safari, Dubai Mall & Marina tour.', 5, '[\"Hotel\",\"Airport Transfers\",\"Desert Safari\",\"City Tour\"]', NULL, NULL, NULL, '1299.00', 20, 1, 1, '2026-06-13 21:00:39'),
(2, 2, 'Paris Romance 4 Days', 'Eiffel Tower, Louvre Museum, Seine River Cruise & Versailles.', 4, '[\"Hotel\",\"Breakfast\",\"City Tour\",\"River Cruise\"]', NULL, NULL, NULL, '1099.00', 20, 1, 1, '2026-06-13 21:00:39'),
(3, 3, 'Tokyo Explorer 7 Days', 'Shibuya, Kyoto temples, Mt Fuji day trip, tea ceremony.', 7, '[\"Hotel\",\"Breakfast\",\"JR Pass\",\"City Tour\",\"Mt Fuji Trip\"]', NULL, NULL, NULL, '2199.00', 20, 1, 1, '2026-06-13 21:00:39'),
(4, 4, 'NYC Weekend 3 Days', 'Statue of Liberty, Times Square, Central Park & Brooklyn Bridge.', 3, '[\"Hotel\",\"Airport Transfers\",\"City Tour\"]', NULL, NULL, NULL, '899.00', 20, 0, 1, '2026-06-13 21:00:39'),
(5, 6, 'Bangkok Adventure 5D', 'Grand Palace, Chao Phraya cruise, floating market & island trip.', 5, '[\"Hotel\",\"Breakfast\",\"City Tour\",\"Island Trip\"]', NULL, NULL, NULL, '749.00', 20, 0, 1, '2026-06-13 21:00:39');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
CREATE TABLE IF NOT EXISTS `users` (
  `user_id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `full_name` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `date_of_birth` date DEFAULT NULL,
  `profile_image` varchar(255) DEFAULT NULL,
  `role` enum('customer','admin','agent') NOT NULL DEFAULT 'customer',
  `is_verified` tinyint(1) NOT NULL DEFAULT 0,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`user_id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=MyISAM AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`user_id`, `full_name`, `email`, `password_hash`, `phone`, `date_of_birth`, `profile_image`, `role`, `is_verified`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 'Admin User', 'admin@tourismsite.com', '$2b$12$placeholderhashadmin', NULL, NULL, NULL, 'admin', 1, 1, '2026-06-13 21:00:39', '2026-06-13 21:00:39');

-- --------------------------------------------------------

--
-- Table structure for table `user_addresses`
--

DROP TABLE IF EXISTS `user_addresses`;
CREATE TABLE IF NOT EXISTS `user_addresses` (
  `address_id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` int(10) UNSIGNED NOT NULL,
  `street` varchar(200) DEFAULT NULL,
  `city` varchar(100) DEFAULT NULL,
  `state` varchar(100) DEFAULT NULL,
  `country` varchar(100) DEFAULT NULL,
  `postal_code` varchar(20) DEFAULT NULL,
  `is_default` tinyint(1) NOT NULL DEFAULT 0,
  PRIMARY KEY (`address_id`),
  KEY `user_id` (`user_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Stand-in structure for view `v_available_rooms`
-- (See below for the actual view)
--
DROP VIEW IF EXISTS `v_available_rooms`;
CREATE TABLE IF NOT EXISTS `v_available_rooms` (
`room_type_id` int(10) unsigned
,`hotel_id` int(10) unsigned
,`hotel_name` varchar(150)
,`destination` varchar(150)
,`type_name` varchar(100)
,`capacity` tinyint(3) unsigned
,`price_per_night` decimal(10,2)
,`available_rooms` bigint(21) unsigned
);

-- --------------------------------------------------------

--
-- Stand-in structure for view `v_booking_summary`
-- (See below for the actual view)
--
DROP VIEW IF EXISTS `v_booking_summary`;
CREATE TABLE IF NOT EXISTS `v_booking_summary` (
`user_id` int(10) unsigned
,`full_name` varchar(100)
,`email` varchar(150)
,`hotel_bookings` decimal(22,0)
,`flight_bookings` decimal(22,0)
,`car_rentals` decimal(22,0)
,`package_bookings` decimal(22,0)
);

-- --------------------------------------------------------

--
-- Table structure for table `wishlists`
--

DROP TABLE IF EXISTS `wishlists`;
CREATE TABLE IF NOT EXISTS `wishlists` (
  `wishlist_id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` int(10) UNSIGNED NOT NULL,
  `destination_id` int(10) UNSIGNED DEFAULT NULL,
  `hotel_id` int(10) UNSIGNED DEFAULT NULL,
  `package_id` int(10) UNSIGNED DEFAULT NULL,
  `saved_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`wishlist_id`),
  KEY `user_id` (`user_id`),
  KEY `destination_id` (`destination_id`),
  KEY `hotel_id` (`hotel_id`),
  KEY `package_id` (`package_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Structure for view `v_available_rooms`
--
DROP TABLE IF EXISTS `v_available_rooms`;

DROP VIEW IF EXISTS `v_available_rooms`;
CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `v_available_rooms`  AS SELECT `rt`.`room_type_id` AS `room_type_id`, `h`.`hotel_id` AS `hotel_id`, `h`.`name` AS `hotel_name`, `d`.`name` AS `destination`, `rt`.`type_name` AS `type_name`, `rt`.`capacity` AS `capacity`, `rt`.`price_per_night` AS `price_per_night`, `rt`.`total_rooms`- coalesce(`booked`.`cnt`,0) AS `available_rooms` FROM (((`room_types` `rt` join `hotels` `h` on(`h`.`hotel_id` = `rt`.`hotel_id`)) join `destinations` `d` on(`d`.`destination_id` = `h`.`destination_id`)) left join (select `hotel_bookings`.`room_type_id` AS `room_type_id`,count(0) AS `cnt` from `hotel_bookings` where `hotel_bookings`.`status` in ('pending','confirmed','checked_in') and `hotel_bookings`.`check_out_date` > curdate() group by `hotel_bookings`.`room_type_id`) `booked` on(`booked`.`room_type_id` = `rt`.`room_type_id`)) WHERE `rt`.`is_available` = 1 AND `h`.`is_active` = 11  ;

-- --------------------------------------------------------

--
-- Structure for view `v_booking_summary`
--
DROP TABLE IF EXISTS `v_booking_summary`;

DROP VIEW IF EXISTS `v_booking_summary`;
CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `v_booking_summary`  AS SELECT `u`.`user_id` AS `user_id`, `u`.`full_name` AS `full_name`, `u`.`email` AS `email`, sum(case when `hb`.`booking_id` is not null then 1 else 0 end) AS `hotel_bookings`, sum(case when `fb`.`booking_id` is not null then 1 else 0 end) AS `flight_bookings`, sum(case when `cr`.`rental_id` is not null then 1 else 0 end) AS `car_rentals`, sum(case when `pb`.`booking_id` is not null then 1 else 0 end) AS `package_bookings` FROM ((((`users` `u` left join `hotel_bookings` `hb` on(`hb`.`user_id` = `u`.`user_id`)) left join `flight_bookings` `fb` on(`fb`.`user_id` = `u`.`user_id`)) left join `car_rentals` `cr` on(`cr`.`user_id` = `u`.`user_id`)) left join `package_bookings` `pb` on(`pb`.`user_id` = `u`.`user_id`)) GROUP BY `u`.`user_id`, `u`.`full_name`, `u`.`email``email`  ;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
