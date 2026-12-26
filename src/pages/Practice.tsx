import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { categories } from '../data/mockData';

// Practice activities are linked to their category until the Practice module is built.
const activities = [
  { id: 'p1', categoryId: 'financial', title: 'Sort expenses into needs and wants', minutes: 10 },
  { id: 'p2', categoryId: 'cyber', title: 'Spot the fake message', minutes: 5 },
  { id: 'p3', categoryId: 'health', title: 'Plan tomorrow’s meals', minutes: 8 },
  { id: 'p4', categoryId: 'communication', title: 'Rewrite a formal email', minutes: 6 },
];

export default function Practice() {
  return (
    <div className="container-narrow">
      <PageHeader title="Practice" subtitle="Apply what you learned with hands-on activities." />
      <div className="grid grid-2">
        {activities.map((act) => {
          const cat = categories.find((c) => c.id === act.categoryId);
          return (
            <Link key={act.id} to={`/learn/${act.categoryId}`} className="card card-link">
              <span className="card-icon">{cat?.icon}</span>
              <h3>{act.title}</h3>
              <p>{cat?.title}</p>
              <div className="card-meta"><span>{act.minutes} min</span><span>Open →</span></div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
