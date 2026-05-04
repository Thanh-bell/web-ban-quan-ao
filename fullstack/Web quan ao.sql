-- Tạo database
CREATE DATABASE App_todoss;
GO

-- Tạo bảng Users
CREATE TABLE Users (
    id INT IDENTITY(1,1) PRIMARY KEY,
    name NVARCHAR(100) NOT NULL,
    email NVARCHAR(100) UNIQUE NOT NULL,
    password NVARCHAR(255) NOT NULL,
    created_at DATETIME DEFAULT GETDATE()
);
GO

-- Tạo bảng Products
CREATE TABLE Products (
    id INT IDENTITY(1,1) PRIMARY KEY,
    name NVARCHAR(100) NOT NULL,
    description NVARCHAR(500),
    price DECIMAL(10, 2) NOT NULL,
    image_url NVARCHAR(255),
    category NVARCHAR(50),
    created_at DATETIME DEFAULT GETDATE()
);
GO


INSERT INTO Products (name, description, price, image_url, category)
VALUES
(N'Áo khoác', N'Áo Khoác Blouson Kéo Khóa', 299000, 'https://image.uniqlo.com/UQ/ST3/vn/imagesgoods/448034/item/vngoods_08_448034_3x4.jpg?width=294', 'AO'),
(N'Áo khoác ', N'áo bơi đẹp', 399000, 'https://image.uniqlo.com/UQ/ST3/vn/imagesgoods/478988/item/vngoods_69_478988_3x4.jpg?width=294', 'AO'),
(N'Áo khoác', N'Áo Khoác Hai Mặt', 179000, 'https://image.uniqlo.com/UQ/ST3/vn/imagesgoods/475039/item/vngoods_08_475039_3x4.jpg?width=294', 'AO'),
(N'Áo khoác', N'Áo Khoác Hai Mặt', 359000, 'https://image.uniqlo.com/UQ/ST3/vn/imagesgoods/476942/item/vngoods_64_476942_3x4.jpg?width=294', ' AO'),
(N'Áo khoác bomber', N'Áo Khoác Hai Mặt', 499000, 'https://image.uniqlo.com/UQ/ST3/vn/imagesgoods/464024/item/vngoods_27_464024_3x4.jpg?width=294', 'AO'),
(N'Áo khoác', N'Áo Khoác Hai Mặt', 279000, 'https://image.uniqlo.com/UQ/ST3/vn/imagesgoods/467763/item/vngoods_03_467763_3x4.jpg?width=294', 'AO'),
(N'Áo khoác', N'Áo Khoác Hai Mặt', 389000, 'https://image.uniqlo.com/UQ/ST3/vn/imagesgoods/470118/item/vngoods_01_470118_3x4.jpg?width=294', 'AO'),
(N'Áo khoác', N'Áo Khoác Hai Mặt', 249000, 'https://image.uniqlo.com/UQ/ST3/AsianCommon/imagesgoods/478228/item/goods_56_478228_3x4.jpg?width=294', 'AO'),
(N'Áo khoác', N'Áo Khoác Hai Mặt', 229000, 'https://image.uniqlo.com/UQ/ST3/vn/imagesgoods/475037/item/vngoods_09_475037_3x4.jpg?width=294', 'AO'),
(N'Áo khoác', N'Áo Khoác Hai Mặt', 199000, 'https://image.uniqlo.com/UQ/ST3/vn/imagesgoods/475402/item/vngoods_32_475402_3x4.jpg?width=294', 'AO'),
(N'Áo khoác', N'Áo Khoác Hai Mặt', 289000, 'https://image.uniqlo.com/UQ/ST3/vn/imagesgoods/475634/item/vngoods_07_475634_3x4.jpg?width=294', 'AO')

select * from Products 
DELETE FROM Products;
