import styles from './ModalWindowEdit.module.css'
import type { Product, ProductCreateDTO } from "../../types";
import { useState } from 'react';

interface ModalWindowEditProps {
	product: Product;
	onClose: () => void;
	onSave: (data: ProductCreateDTO) => void;
}


export function ModalWindowEdit({ product, onClose, onSave }: ModalWindowEditProps) {
	const [name, setName] = useState(product.name);
	const [price, setPrice] = useState(product.price);

	return (
		<div className={styles.modalBackground} onClick={onClose}>
			<div className={styles.modalWindow} onClick={e => e.stopPropagation()}>

				<input
					value={name}
					onChange={e => setName(e.target.value)}
					className={styles.nameInput}
				/>

				<input
					type="number"
					value={price}
					onChange={e => setPrice(Number(e.target.value))}
					className={styles.priceInput}
				/>

				<div className={styles.actions}>
					<button onClick={onClose} className={styles.cancellButton}>Отмена</button>
					<button onClick={() => onSave({ name, price })} className={styles.confirmButton}>Сохранить</button>
				</div>
			</div>
		</div>
	);
}