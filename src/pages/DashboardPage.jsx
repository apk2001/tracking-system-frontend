import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import CategoryNav from '../components/layout/CategoryNav';
import DataTable from '../components/dashboard/DataTable';
import { CATEGORIES } from '../api/categories';

export default function DashboardPage() {
  const { category: categoryKey } = useParams();
  const navigate = useNavigate();
  const activeCategory = CATEGORIES.find((category) => category.key === categoryKey) ?? CATEGORIES[0];

  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!categoryKey) {
      navigate(`/dashboard/${CATEGORIES[0].key}`, { replace: true });
    }
  }, [categoryKey, navigate]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    activeCategory.api
      .getRecent()
      .then((data) => {
        if (!cancelled) {
          setRows(data);
        }
      })
      .catch((fetchError) => {
        if (!cancelled) {
          setError(fetchError.message);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [activeCategory]);

  return (
    <div className="page page--dashboard">
      <CategoryNav categories={CATEGORIES} />
      <div className="dashboard-content">
        <h2 className="dashboard-content__title">{activeCategory.label} — Recent 10</h2>
        {loading && <p>Loading...</p>}
        {error && <p className="dashboard-content__error">{error}</p>}
        {!loading && !error && <DataTable columns={activeCategory.tableColumns} rows={rows} />}
      </div>
    </div>
  );
}
