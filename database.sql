-- MariaDB dump 10.19  Distrib 10.4.32-MariaDB, for Win64 (AMD64)
--
-- Host: localhost    Database: p628155_furniture
-- ------------------------------------------------------
-- Server version	10.4.32-MariaDB

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `product_categories`
--

DROP TABLE IF EXISTS `product_categories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `product_categories` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `product_categories`
--

LOCK TABLES `product_categories` WRITE;
/*!40000 ALTER TABLE `product_categories` DISABLE KEYS */;
INSERT INTO `product_categories` VALUES (1,'Направляющие и петли'),(2,'Крепёжная фурнитура'),(3,'Опоры и колеса'),(4,'Навесы и шины');
/*!40000 ALTER TABLE `product_categories` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `products`
--

DROP TABLE IF EXISTS `products`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `products` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `category_id` int(11) DEFAULT NULL,
  `tovar_name` varchar(255) NOT NULL,
  `tovar_kol` int(11) DEFAULT 0,
  `tovar_link` varchar(500) DEFAULT '',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=26 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `products`
--

LOCK TABLES `products` WRITE;
/*!40000 ALTER TABLE `products` DISABLE KEYS */;
INSERT INTO `products` VALUES (11,1,'Направляющая скрытого монтажа AQ STEALTH soft (ДСП до 19мм) 450',12,'https://wline.ru/napravlyayushchaya_skrytogo_montazha_stealth_sinkhronizirovannaya_polnogo_vydvizheniya_s_dovodchikom_aq-31365-p/31370'),(12,1,'Петля накладная AQ V.2 Clip со шнековой регулировкой с доводчиком',10,'https://wline.ru/petli_v_2_s_dovodchikom_clip_on_aq-219349-p/219350'),(13,2,'Конфирмат 7*50',150,'https://wline.ru/styazhka_konfirmat-10493-p/30118'),(14,2,'Эксцентрик AQ X-CENTRIC 15 стальной H=11,3 мм',45,'https://wline.ru/ekstsentrik_aq-217959-p/217963'),(15,2,'Винт для AQ X-CENTRIC 15 L=34 мм',45,'https://wline.ru/vint_ekstsentrika_aq-217333-p/217338'),(16,2,'Саморезы 4*30 белые',300,'https://wline.ru/samorezy_belye-24672-p/30116'),(17,2,'Саморезы 4*16 белые',200,'https://wline.ru/samorezy_belye-24672-p/30114'),(18,2,'Шкант деревянный 8*35',1000,'https://wline.ru/shkant-12526-p/16866'),(19,3,'Опора AQ LEGA-PLAST 100 (обычная черная)',50,'https://wline.ru/opora_plastikovaya_chernaya_s_uporom-28629-p/220677'),(20,3,'Опора AQ LEGA 39 регулируемая под саморез',5,'https://wline.ru/opora_reguliruemaya_pod_samorez_aq_lega-218686-p/218700?OFFER_ID=218700'),(21,3,'Подпятник регулируемый M6 черный',10,'https://wline.ru/podpyatnik_reguliruemyy_m6_so_vtulkoy-14992-p/28896'),(22,4,'Шина монтажная цинк L-2000 Grade',3000,'https://wline.ru/shina_montazhnaya-10937-p/27161'),(23,4,'Навес AQ HOLD 06 под саморезы нагрузка 50 кг левый',0,'https://wline.ru/naves_karkasa_hold_pod_samorezy_aq-216494-p/216496'),(24,4,'Навес AQ HOLD 06 под саморезы нагрузка 50 кг правый',0,'https://wline.ru/naves_karkasa_hold_pod_samorezy_aq-216494-p/216497'),(25,1,'Петля накладная AQ Clip без пружины (с заглушками)',0,'https://wline.ru/petli_bez_pruzhiny_clip_on_aq-29844-p/219078');
/*!40000 ALTER TABLE `products` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `project_files`
--

DROP TABLE IF EXISTS `project_files`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `project_files` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `project_id` int(11) NOT NULL,
  `file_name` varchar(255) NOT NULL,
  `original_name` varchar(255) NOT NULL,
  `file_size` int(11) DEFAULT 0,
  `mime_type` varchar(100) DEFAULT '',
  `uploaded_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `project_id` (`project_id`),
  CONSTRAINT `project_files_ibfk_1` FOREIGN KEY (`project_id`) REFERENCES `projects` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `project_files`
--

LOCK TABLES `project_files` WRITE;
/*!40000 ALTER TABLE `project_files` DISABLE KEYS */;
INSERT INTO `project_files` VALUES (1,11,'file_6a098e8caef395.62405761.xlsx','Фурнитура.xlsx',12186,'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','2026-05-17 09:46:52'),(2,11,'file_6a098e91eef4c9.72480420.pdf','Столешница.pdf',150356,'application/pdf','2026-05-17 09:46:57'),(5,11,'file_6a098ec43633a9.47269355.jpg','Общий вид.jpg',85032,'image/jpeg','2026-05-17 09:47:48'),(6,11,'file_6a098ed663f2d5.34875068.jpg','Фронт с размерами.jpg',102554,'image/jpeg','2026-05-17 09:48:06'),(7,11,'file_6a098ee3d0be41.18079125.jpg','Вид справа с размерами.jpg',58741,'image/jpeg','2026-05-17 09:48:19'),(8,11,'file_6a098eef1d7904.16336985.jpg','Вид сверху.jpg',41964,'image/jpeg','2026-05-17 09:48:31');
/*!40000 ALTER TABLE `project_files` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `projects`
--

DROP TABLE IF EXISTS `projects`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `projects` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `project_name` varchar(255) NOT NULL,
  `client_FIO` varchar(255) NOT NULL,
  `client_address` varchar(255) DEFAULT NULL,
  `client_phone` varchar(50) DEFAULT NULL,
  `dogovor_date` date NOT NULL,
  `dogovor_cost` decimal(10,2) DEFAULT 0.00,
  `dogovor_srok` varchar(100) DEFAULT NULL,
  `dogovor_prib` decimal(10,2) DEFAULT 0.00,
  `dogovor_tech` enum('Не отправлен','В работе','Готово') DEFAULT 'Не отправлен',
  `dogovor_proizv` enum('Не отправлен','В работе','Готово','Доставлен') DEFAULT 'Не отправлен',
  `dogovor_furnitura` enum('В наличии','Не в наличии') DEFAULT 'В наличии',
  `dogovor_ustanovka` enum('Установлен','Не установлен') DEFAULT 'Не установлен',
  `archived` tinyint(1) NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`),
  KEY `idx_archived` (`archived`)
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `projects`
--

LOCK TABLES `projects` WRITE;
/*!40000 ALTER TABLE `projects` DISABLE KEYS */;
INSERT INTO `projects` VALUES (11,'Кухня Толя','Грибов Анатолий','Вощиково','+79010473904','2026-03-07',155000.00,'13.05.2026',0.00,'Готово','Не отправлен','Не в наличии','Не установлен',0),(12,'Шкафы-купе Назарово','Иван Барсуков','Назарово, Янтарная, 25','+79032828822','2025-12-09',224000.00,'18.02.2026',44733.42,'Готово','Готово','В наличии','Не установлен',0),(13,'Шкаф и тумба в ванную','Иван Барсуков','Назарово, Янтарная, 25','+79032828822','2026-01-21',84000.00,'27.03.2026',27509.14,'В работе','В работе','Не в наличии','Не установлен',0);
/*!40000 ALTER TABLE `projects` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `users` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `username` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'admin','$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi'),(2,'Kaiser','$2y$10$l3bhuyv5S7e8xaNklPQolefr1.n3jKhdlCsOSw0tcfw4.L4vjoK7i'),(3,'IrenkovaLD','$2y$10$Pv7/WccumlaqgGXKSb/2P.unfI5TzO5GqlGB88vVlROO9i/fUbCv.');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-05-17 22:15:35
