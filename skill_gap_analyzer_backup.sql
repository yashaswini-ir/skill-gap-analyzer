-- MySQL dump 10.13  Distrib 8.0.46, for Win64 (x86_64)
--
-- Host: localhost    Database: skill_gap_analyzer
-- ------------------------------------------------------
-- Server version	8.0.46

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `assessment_question`
--

DROP TABLE IF EXISTS `assessment_question`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `assessment_question` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `correct_answer` varchar(255) DEFAULT NULL,
  `difficulty_level` int DEFAULT NULL,
  `optiona` varchar(255) DEFAULT NULL,
  `optionb` varchar(255) DEFAULT NULL,
  `optionc` varchar(255) DEFAULT NULL,
  `optiond` varchar(255) DEFAULT NULL,
  `question_text` varchar(1000) DEFAULT NULL,
  `skill_id` bigint DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `assessment_question`
--

LOCK TABLES `assessment_question` WRITE;
/*!40000 ALTER TABLE `assessment_question` DISABLE KEYS */;
/*!40000 ALTER TABLE `assessment_question` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `job_role`
--

DROP TABLE IF EXISTS `job_role`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `job_role` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `description` varchar(255) DEFAULT NULL,
  `role_name` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=47 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `job_role`
--

LOCK TABLES `job_role` WRITE;
/*!40000 ALTER TABLE `job_role` DISABLE KEYS */;
INSERT INTO `job_role` VALUES (1,'Develops software applications using programming languages','Software Developer'),(2,'Develops applications using Java, OOP, SQL and JDBC','Java Developer'),(3,'Develops websites using HTML, CSS, JavaScript and APIs','Web Developer'),(4,'Develops applications using Python, SQL and APIs','Python Developer'),(5,'Analyzes data using Excel, SQL, Python and Power BI','Data Analyst'),(6,'Builds AI and machine learning solutions using Python','AI/ML Engineer'),(7,'Develops applications using Java, OOP, SQL and JDBC','Java Developer'),(8,'Develops websites using HTML, CSS, JavaScript and APIs','Web Developer'),(9,'Develops applications using Python, SQL and APIs','Python Developer'),(10,'Analyzes data using Excel, SQL, Python and Power BI','Data Analyst'),(11,'Builds AI and machine learning solutions using Python','AI/ML Engineer'),(12,'Develops applications using Java, OOP, SQL and JDBC','Java Developer'),(13,'Develops websites using HTML, CSS, JavaScript and APIs','Web Developer'),(14,'Develops applications using Python, SQL and APIs','Python Developer'),(15,'Analyzes data using Excel, SQL, Python and Power BI','Data Analyst'),(16,'Builds AI and machine learning solutions using Python','AI/ML Engineer'),(17,'Develops applications using Java, OOP, SQL and JDBC','Java Developer'),(18,'Develops websites using HTML, CSS, JavaScript and APIs','Web Developer'),(19,'Develops applications using Python, SQL and APIs','Python Developer'),(20,'Analyzes data using Excel, SQL, Python and Power BI','Data Analyst'),(21,'Builds AI and machine learning solutions using Python','AI/ML Engineer'),(22,'Develops applications using Java, OOP, SQL and JDBC','Java Developer'),(23,'Develops websites using HTML, CSS, JavaScript and APIs','Web Developer'),(24,'Develops applications using Python, SQL and APIs','Python Developer'),(25,'Analyzes data using Excel, SQL, Python and Power BI','Data Analyst'),(26,'Builds AI and machine learning solutions using Python','AI/ML Engineer'),(27,'Develops applications using Java, OOP, SQL and JDBC','Java Developer'),(28,'Develops websites using HTML, CSS, JavaScript and APIs','Web Developer'),(29,'Develops applications using Python, SQL and APIs','Python Developer'),(30,'Analyzes data using Excel, SQL, Python and Power BI','Data Analyst'),(31,'Builds AI and machine learning solutions using Python','AI/ML Engineer'),(32,'Develops applications using Java, OOP, SQL and JDBC','Java Developer'),(33,'Develops websites using HTML, CSS, JavaScript and APIs','Web Developer'),(34,'Develops applications using Python, SQL and APIs','Python Developer'),(35,'Analyzes data using Excel, SQL, Python and Power BI','Data Analyst'),(36,'Builds AI and machine learning solutions using Python','AI/ML Engineer'),(37,'Develops applications using Java, OOP, SQL and JDBC','Java Developer'),(38,'Develops websites using HTML, CSS, JavaScript and APIs','Web Developer'),(39,'Develops applications using Python, SQL and APIs','Python Developer'),(40,'Analyzes data using Excel, SQL, Python and Power BI','Data Analyst'),(41,'Builds AI and machine learning solutions using Python','AI/ML Engineer'),(42,'Develops applications using Java, OOP, SQL and JDBC','Java Developer'),(43,'Develops websites using HTML, CSS, JavaScript and APIs','Web Developer'),(44,'Develops applications using Python, SQL and APIs','Python Developer'),(45,'Analyzes data using Excel, SQL, Python and Power BI','Data Analyst'),(46,'Builds AI and machine learning solutions using Python','AI/ML Engineer');
/*!40000 ALTER TABLE `job_role` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `job_role_skill`
--

DROP TABLE IF EXISTS `job_role_skill`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `job_role_skill` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `job_role_id` bigint DEFAULT NULL,
  `skill_id` bigint DEFAULT NULL,
  `required_level` int DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `job_role_skill`
--

LOCK TABLES `job_role_skill` WRITE;
/*!40000 ALTER TABLE `job_role_skill` DISABLE KEYS */;
INSERT INTO `job_role_skill` VALUES (1,1,1,5),(2,1,2,4),(3,1,3,4),(4,1,4,4);
/*!40000 ALTER TABLE `job_role_skill` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `skill`
--

DROP TABLE IF EXISTS `skill`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `skill` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `category` varchar(255) DEFAULT NULL,
  `skill_name` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=149 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `skill`
--

LOCK TABLES `skill` WRITE;
/*!40000 ALTER TABLE `skill` DISABLE KEYS */;
INSERT INTO `skill` VALUES (1,'Programming','Java'),(2,'Programming','Python'),(3,'Programming','C++'),(4,'Database','SQL'),(5,'Web Development','HTML'),(6,'Programming','OOP'),(7,'Backend','JDBC'),(8,'Programming','Data Structures'),(9,'Web Development','CSS'),(10,'Web Development','JavaScript'),(11,'Web Development','React'),(12,'Backend','APIs'),(13,'Backend','Django'),(14,'Data Analysis','Excel'),(15,'Data Analysis','Statistics'),(16,'Data Analysis','Power BI'),(17,'AI/ML','Mathematics'),(18,'AI/ML','Machine Learning'),(19,'Programming','OOP'),(20,'Backend','JDBC'),(21,'Programming','Data Structures'),(22,'Web Development','CSS'),(23,'Web Development','JavaScript'),(24,'Web Development','React'),(25,'Backend','APIs'),(26,'Backend','Django'),(27,'Data Analysis','Excel'),(28,'Data Analysis','Statistics'),(29,'Data Analysis','Power BI'),(30,'AI/ML','Mathematics'),(31,'AI/ML','Machine Learning'),(32,'Programming','OOP'),(33,'Backend','JDBC'),(34,'Programming','Data Structures'),(35,'Web Development','CSS'),(36,'Web Development','JavaScript'),(37,'Web Development','React'),(38,'Backend','APIs'),(39,'Backend','Django'),(40,'Data Analysis','Excel'),(41,'Data Analysis','Statistics'),(42,'Data Analysis','Power BI'),(43,'AI/ML','Mathematics'),(44,'AI/ML','Machine Learning'),(45,'Programming','OOP'),(46,'Backend','JDBC'),(47,'Programming','Data Structures'),(48,'Web Development','CSS'),(49,'Web Development','JavaScript'),(50,'Web Development','React'),(51,'Backend','APIs'),(52,'Backend','Django'),(53,'Data Analysis','Excel'),(54,'Data Analysis','Statistics'),(55,'Data Analysis','Power BI'),(56,'AI/ML','Mathematics'),(57,'AI/ML','Machine Learning'),(58,'Programming','OOP'),(59,'Backend','JDBC'),(60,'Programming','Data Structures'),(61,'Web Development','CSS'),(62,'Web Development','JavaScript'),(63,'Web Development','React'),(64,'Backend','APIs'),(65,'Backend','Django'),(66,'Data Analysis','Excel'),(67,'Data Analysis','Statistics'),(68,'Data Analysis','Power BI'),(69,'AI/ML','Mathematics'),(70,'AI/ML','Machine Learning'),(71,'Programming','OOP'),(72,'Backend','JDBC'),(73,'Programming','Data Structures'),(74,'Web Development','CSS'),(75,'Web Development','JavaScript'),(76,'Web Development','React'),(77,'Backend','APIs'),(78,'Backend','Django'),(79,'Data Analysis','Excel'),(80,'Data Analysis','Statistics'),(81,'Data Analysis','Power BI'),(82,'AI/ML','Mathematics'),(83,'AI/ML','Machine Learning'),(84,'Programming','OOP'),(85,'Backend','JDBC'),(86,'Programming','Data Structures'),(87,'Web Development','CSS'),(88,'Web Development','JavaScript'),(89,'Web Development','React'),(90,'Backend','APIs'),(91,'Backend','Django'),(92,'Data Analysis','Excel'),(93,'Data Analysis','Statistics'),(94,'Data Analysis','Power BI'),(95,'AI/ML','Mathematics'),(96,'AI/ML','Machine Learning'),(97,'Programming','OOP'),(98,'Backend','JDBC'),(99,'Programming','Data Structures'),(100,'Web Development','CSS'),(101,'Web Development','JavaScript'),(102,'Web Development','React'),(103,'Backend','APIs'),(104,'Backend','Django'),(105,'Data Analysis','Excel'),(106,'Data Analysis','Statistics'),(107,'Data Analysis','Power BI'),(108,'AI/ML','Mathematics'),(109,'AI/ML','Machine Learning'),(110,'Programming','OOP'),(111,'Backend','JDBC'),(112,'Programming','Data Structures'),(113,'Web Development','CSS'),(114,'Web Development','JavaScript'),(115,'Web Development','React'),(116,'Backend','APIs'),(117,'Backend','Django'),(118,'Data Analysis','Excel'),(119,'Data Analysis','Statistics'),(120,'Data Analysis','Power BI'),(121,'AI/ML','Mathematics'),(122,'AI/ML','Machine Learning'),(123,'Programming','OOP'),(124,'Backend','JDBC'),(125,'Programming','Data Structures'),(126,'Web Development','CSS'),(127,'Web Development','JavaScript'),(128,'Web Development','React'),(129,'Backend','APIs'),(130,'Backend','Django'),(131,'Data Analysis','Excel'),(132,'Data Analysis','Statistics'),(133,'Data Analysis','Power BI'),(134,'AI/ML','Mathematics'),(135,'AI/ML','Machine Learning'),(136,'Programming','OOP'),(137,'Backend','JDBC'),(138,'Programming','Data Structures'),(139,'Web Development','CSS'),(140,'Web Development','JavaScript'),(141,'Web Development','React'),(142,'Backend','APIs'),(143,'Backend','Django'),(144,'Data Analysis','Excel'),(145,'Data Analysis','Statistics'),(146,'Data Analysis','Power BI'),(147,'AI/ML','Mathematics'),(148,'AI/ML','Machine Learning');
/*!40000 ALTER TABLE `skill` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `student`
--

DROP TABLE IF EXISTS `student`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `student` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `college` varchar(255) DEFAULT NULL,
  `department` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `name` varchar(255) DEFAULT NULL,
  `year_of_study` int DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `student`
--

LOCK TABLES `student` WRITE;
/*!40000 ALTER TABLE `student` DISABLE KEYS */;
INSERT INTO `student` VALUES (1,'ABC Engineering College','CSE','ananya@example.com','Ananya',2),(2,'Vidyavardhaka college of engineering ','CSE','mechatty6@gmail.com','yani',NULL),(3,'Vidyavardhaka college of engineering ','CSE','mechatty6@gmail.com','Yashaswini I.R',NULL),(4,'Vidyavardhaka college of engineering ','CSE','mechatty6@gmail.com','Yashaswini I.R',NULL);
/*!40000 ALTER TABLE `student` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `student_skill`
--

DROP TABLE IF EXISTS `student_skill`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `student_skill` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `proficiency_level` int DEFAULT NULL,
  `skill_id` bigint DEFAULT NULL,
  `student_id` bigint DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `student_skill`
--

LOCK TABLES `student_skill` WRITE;
/*!40000 ALTER TABLE `student_skill` DISABLE KEYS */;
INSERT INTO `student_skill` VALUES (1,3,1,1);
/*!40000 ALTER TABLE `student_skill` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-05 23:36:57
