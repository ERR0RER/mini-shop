package com.example.mini_shop.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.mini_shop.dto.ProductCreateDTO;
import com.example.mini_shop.dto.ProductDTO;
import com.example.mini_shop.service.ProductService;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "http://localhost:5173")

public class ProductController {
	private final ProductService service;

	public ProductController(ProductService service) {
		this.service = service;
	}

	@GetMapping
	public List<ProductDTO> getAllProducts() {
		return service.getAllProducts();
	}

	@PostMapping
	public ProductDTO createProduct(@RequestBody ProductCreateDTO dto) {
		return service.createProduct(dto);
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<Void> deleteProduct(@PathVariable Long id) {
		service.deleteProduct(id);

		return ResponseEntity.noContent().build();
	}

	@GetMapping("/{id}")
	public ProductDTO findProductById(@PathVariable Long id) {
		return service.findProductById(id);
	}

	@PutMapping("/{id}")
	public ProductDTO updateProduct(
			@PathVariable Long id,
			@RequestBody ProductCreateDTO dto) {
		return service.updateProduct(id, dto);
	}
}
