CREATE DATABASE portfolio;
USE portfolio;
CREATE TABLE projects(
id INT PRIMARY KEY AUTO_INCREMENT,
title VARCHAR(100),
description TEXT,
github VARCHAR(255)
);
INSERT INTO projects(title,description,github)
VALUES('Portfolio Website','Personal portfolio','https://github.com/yourusername/portfolio');
