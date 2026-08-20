import CategoryForm from '../components/forms/CategoryForm';
import { CATEGORIES } from '../api/categories';

export default function InputsPage() {
  return (
    <div className="page page--inputs">
      {CATEGORIES.map((category) => (
        <CategoryForm key={category.key} category={category} />
      ))}
    </div>
  );
}
