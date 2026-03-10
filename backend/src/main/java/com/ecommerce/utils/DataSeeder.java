package com.ecommerce.utils;

import com.ecommerce.model.entity.Category;
import com.ecommerce.model.entity.Product;
import com.ecommerce.model.entity.User;
import com.ecommerce.model.enums.Role;
import com.ecommerce.repository.CategoryRepository;
import com.ecommerce.repository.ProductRepository;
import com.ecommerce.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataSeeder implements CommandLineRunner {

        private final UserRepository userRepository;
        private final CategoryRepository categoryRepository;
        private final ProductRepository productRepository;
        private final PasswordEncoder passwordEncoder;

        @Override
        public void run(String... args) {
                if (userRepository.count() > 0) {
                        log.info("Database already seeded, skipping...");
                        return;
                }

                log.info("Seeding database...");

                // Create admin user
                User admin = User.builder()
                                .email("admin@ecommerce.com")
                                .password(passwordEncoder.encode("admin123"))
                                .firstName("Admin")
                                .lastName("User")
                                .phone("+91-9999999999")
                                .role(Role.ROLE_ADMIN)
                                .build();
                userRepository.save(admin);

                // Create demo user
                User demoUser = User.builder()
                                .email("user@ecommerce.com")
                                .password(passwordEncoder.encode("user123"))
                                .firstName("Demo")
                                .lastName("User")
                                .phone("+91-8888888888")
                                .role(Role.ROLE_USER)
                                .build();
                userRepository.save(demoUser);

                // Create categories
                Category electronics = categoryRepository.save(Category.builder()
                                .name("Electronics").slug("electronics")
                                .description("Laptops, phones, accessories").build());

                Category clothing = categoryRepository.save(Category.builder()
                                .name("Clothing").slug("clothing")
                                .description("Men's and Women's fashion").build());

                // Create products
                List<Product> products = List.of(
                                // Mobiles
                                Product.builder().name("Apple iPhone 15 Pro Max")
                                                .description("Latest iPhone with A17 Pro chip and titanium design.")
                                                .price(new BigDecimal("1199.99")).stockQuantity(30).sku("MOB-IPH-15P")
                                                .imageUrl("https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-15-pro-max-1.jpg")
                                                .category(electronics).active(true).build(),

                                Product.builder().name("OnePlus 12")
                                                .description("Flagship smartphone with Snapdragon 8 Gen 3 processor.")
                                                .price(new BigDecimal("899.99")).stockQuantity(50).sku("MOB-OP-12")
                                                .imageUrl("https://fdn2.gsmarena.com/vv/pics/oneplus/oneplus-12-1.jpg")
                                                .category(electronics).active(true).build(),

                                Product.builder().name("Google Pixel 8 Pro")
                                                .description("Google AI powered smartphone with advanced camera system.")
                                                .price(new BigDecimal("999.99")).stockQuantity(25).sku("MOB-PIX-8P")
                                                .imageUrl("https://fdn2.gsmarena.com/vv/pics/google/google-pixel-8-pro-1.jpg")
                                                .category(electronics).active(true).build(),

                                // Men's Clothing
                                Product.builder().name("Nike Cotton T-Shirt")
                                                .description("Comfortable 100% cotton crew neck t-shirt.")
                                                .price(new BigDecimal("35.00")).stockQuantity(100).sku("CLO-M-NKTS")
                                                .imageUrl("https://images.unsplash.com/photo-1521572163474-6864f9cf17ab")
                                                .category(clothing).active(true).build(),

                                Product.builder().name("Adidas Hoodie")
                                                .description("Warm fleece hoodie with modern fit.")
                                                .price(new BigDecimal("55.00")).stockQuantity(60).sku("CLO-M-ADHD")
                                                .imageUrl("https://images.unsplash.com/photo-1556821840-3a63f95609a7")
                                                .category(clothing).active(true).build(),

                                Product.builder().name("Nike Running Sneakers")
                                                .description("Lightweight running shoes with breathable mesh.")
                                                .price(new BigDecimal("120.00")).stockQuantity(50).sku("CLO-M-NKSN")
                                                .imageUrl("https://images.unsplash.com/photo-1542291026-7eec264c27ff")
                                                .category(clothing).active(true).build(),

                                Product.builder().name("H&M Casual Top")
                                                .description("Stylish casual top for everyday wear.")
                                                .price(new BigDecimal("25.00")).stockQuantity(110).sku("CLO-W-HMCT")
                                                .imageUrl("https://images.unsplash.com/photo-1503342217505-b0a15ec3261c")
                                                .category(clothing).active(true).build(),

                                Product.builder().name("Nike Sports Leggings")
                                                .description("Flexible leggings for workouts.")
                                                .price(new BigDecimal("50.00")).stockQuantity(75).sku("CLO-W-NKSL")
                                                .imageUrl("https://images.unsplash.com/photo-1506629082955-511b1aa562c8")
                                                .category(clothing).active(true).build(),

                                Product.builder().name("Zara Floral Dress")
                                                .description("Elegant floral print dress.")
                                                .price(new BigDecimal("55.00")).stockQuantity(40).sku("CLO-W-ZAFD")
                                                .imageUrl("https://images.unsplash.com/photo-1572804013309-59a88b7e92f1")
                                                .category(clothing).active(true).build(),

                                Product.builder().name("Levi's Slim Fit Jeans")
                                                .description("Classic blue denim jeans with slim fit design.")
                                                .price(new BigDecimal("65.00")).stockQuantity(80).sku("CLO-M-LEVJ")
                                                .imageUrl("https://images.unsplash.com/photo-1542272604-787c3835535d")
                                                .category(clothing).active(true).build(),

                                Product.builder().name("Winter Jacket")
                                                .description("Stylish warm winter jacket suitable for cold weather.")
                                                .price(new BigDecimal("95.00")).stockQuantity(45).sku("CLO-W-JKT")
                                                .imageUrl("https://images.unsplash.com/photo-1520975916090-3105956dac38")
                                                .category(clothing).active(true).build(),

                                Product.builder().name("Men's Casual Denim Jacket")
                                                .description("Classic blue denim jacket perfect for everyday casual wear.")
                                                .price(new BigDecimal("85.00")).stockQuantity(55).sku("CLO-M-DNJKT")
                                                .imageUrl("https://images.unsplash.com/photo-1543076447-215ad9ba6923")
                                                .category(clothing).active(true).build());
                productRepository.saveAll(products);

                log.info("Database seeded successfully with {} products, {} categories, and 2 users",
                                products.size(), 4);
        }
}
