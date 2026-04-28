package com.example.mini_shop.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.mini_shop.dto.ProductCreateDTO;
import com.example.mini_shop.dto.ProductDTO;
import com.example.mini_shop.entity.Product;
import com.example.mini_shop.repository.ProductRepository;

@Service
public class ProductService {
	private final ProductRepository repository;

	public ProductService(ProductRepository repository) {
		this.repository = repository;
	}

	public List<ProductDTO> getAllProducts() {
		return repository.findAll()
				.stream()
				.map(this::toDto)
				.toList();
	}

	public ProductDTO createProduct(ProductCreateDTO dto) {
		Product product = new Product();

		product.setName(dto.name());
		product.setPrice(dto.price());

		Product saved = repository.save(product);

		return toDto(saved);
	}

	private ProductDTO toDto(Product product) {
		return new ProductDTO(product.getId(), product.getName(), product.getPrice());
	}

	public void deleteProduct(Long id) {
		if (!repository.existsById(id)) {
			throw new RuntimeException("Продукт с таким id: " + id + " не найден");
		}

		repository.deleteById(id);
	}

	public ProductDTO findProductById(Long id) {
		Product product = repository.findById(id)
				.orElseThrow(() -> new RuntimeException("Продукт с таким id: " + id + " не найден"));

		return toDto(product);
	}

	public ProductDTO updateProduct(Long id, ProductCreateDTO dto) {
		Product product = repository.findById(id)
				.orElseThrow(() -> new RuntimeException("Продукт с id " + id + " не найден"));

		product.setName(dto.name());
		product.setPrice(dto.price());

		Product saved = repository.save(product);

		return toDto(saved);
	}
}
