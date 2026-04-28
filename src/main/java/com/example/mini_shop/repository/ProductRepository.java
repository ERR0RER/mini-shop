package com.example.mini_shop.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.mini_shop.entity.Product;

public interface ProductRepository extends JpaRepository<Product, Long> {}
