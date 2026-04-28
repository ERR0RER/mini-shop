import { MdOutlineDeleteForever , MdEdit} from "react-icons/md";
import type { Product } from "../../types";
import styles from './ProductCard.module.css'

interface ProductCardProps {
	products: Product
	deleteProduct: (id: number) => void
	onEdit: () => void;
}

export function ProductCard({ products, deleteProduct ,onEdit}: ProductCardProps) {
	return (<div className={styles.card}>
		<h3 className={styles.title}>{products.name}</h3>
		<p className={styles.price}>Цена: {products.price}</p>
		<div className={styles.actions}>
			<div className={styles.editBtn} onClick={onEdit}> { <MdEdit /> } </div>

			<div className={styles.deleteBtn} onClick={() => deleteProduct(products.id)}>
				<MdOutlineDeleteForever />
			</div>
		</div>
	</div>
	)
}
