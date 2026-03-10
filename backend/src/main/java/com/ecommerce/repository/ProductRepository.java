package com.ecommerce.repository;

import com.ecommerce.model.entity.Product;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {

        Page<Product> findAllByActiveTrue(Pageable pageable);

        @Query("SELECT p FROM Product p WHERE p.active = true " +
                        "AND (LOWER(p.name) LIKE LOWER(CONCAT('%', :search, '%')) " +
                        "OR LOWER(p.description) LIKE LOWER(CONCAT('%', :search, '%')))")
        Page<Product> searchByActiveTrue(@Param("search") String search, Pageable pageable);

        @Query("SELECT p FROM Product p WHERE p.active = true AND p.category.id = :categoryId")
        Page<Product> findByActiveTrueAndCategoryId(@Param("categoryId") Long categoryId, Pageable pageable);

        @Query("SELECT p FROM Product p WHERE p.active = true AND p.category.id = :categoryId " +
                        "AND (LOWER(p.name) LIKE LOWER(CONCAT('%', :search, '%')) " +
                        "OR LOWER(p.description) LIKE LOWER(CONCAT('%', :search, '%')))")
        Page<Product> searchByActiveTrueAndCategoryId(
                        @Param("search") String search,
                        @Param("categoryId") Long categoryId,
                        Pageable pageable);

        boolean existsBySku(String sku);
}
